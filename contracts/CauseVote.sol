// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CauseVote {
    // Constants
    uint256 public constant MIN_DEPOSIT = 0.001 ether; // Minimum deposit to vote (0.001 MON)
    uint256 public constant MAX_TITLE_LENGTH = 100;
    uint256 public constant MAX_DESCRIPTION_LENGTH = 500;
    uint256 public constant MAX_CATEGORY_LENGTH = 50;
    struct Cause {
        uint256 id;
        address creator;
        address receiver;
        string title;
        string description;
        string category;
        uint256 votes;
        bool isActive;
        uint256 createdAt;
    }

    mapping(uint256 => Cause) public causes;
    mapping(address => uint256) public deposits;
    mapping(address => bool) public hasVoted;
    mapping(address => mapping(uint256 => bool)) public hasVotedInRound; // Track voting per round
    uint256 public currentRound; // Track current voting round
    
    uint256 public causeCount;
    uint256 public totalPool;
    uint256 public votingEndTime;
    bool public votingActive;
    uint256 public winnerId; // Track the winning cause
    address public winnerReceiver; // Track winner's receiver address
    uint256 public winnerPrizeAmount; // Track prize amount
    
    address public owner;
    bool public paused; // Emergency pause functionality
    
    event CauseCreated(
        uint256 indexed causeId,
        address indexed creator,
        address indexed receiver,
        string title
    );
    event FundsDeposited(
        address indexed depositor,
        uint256 amount
    );
    event VoteCast(
        address indexed voter,
        uint256 indexed causeId
    );
    event VotingEnded(
        uint256 indexed winnerId,
        address indexed receiver,
        uint256 prizeAmount
    );
    event FundsWithdrawn(
        address indexed recipient,
        uint256 amount
    );
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    modifier notPaused() {
        require(!paused, "Contract is paused");
        _;
    }
    
    modifier votingOpen() {
        require(votingActive, "Voting not active");
        require(block.timestamp <= votingEndTime, "Voting period ended");
        _;
    }
    
    constructor(uint256 durationSeconds) {
        owner = msg.sender;
        causeCount = 0;
        totalPool = 0;
        votingActive = true;
        votingEndTime = block.timestamp + durationSeconds;
        currentRound = 1; // Start with round 1
    }
    
    // Create a new cause
    function createCause(
        string memory _title,
        string memory _description,
        string memory _category,
        address _receiver
    ) public notPaused returns (uint256) {
        require(bytes(_title).length > 0, "Title required");
        require(bytes(_title).length <= MAX_TITLE_LENGTH, "Title too long");
        require(bytes(_description).length > 0, "Description required");
        require(bytes(_description).length <= MAX_DESCRIPTION_LENGTH, "Description too long");
        require(bytes(_category).length > 0, "Category required");
        require(bytes(_category).length <= MAX_CATEGORY_LENGTH, "Category too long");
        require(_receiver != address(0), "Invalid receiver address");
        
        causeCount++;
        causes[causeCount] = Cause({
            id: causeCount,
            creator: msg.sender,
            receiver: _receiver,
            title: _title,
            description: _description,
            category: _category,
            votes: 0,
            isActive: true,
            createdAt: block.timestamp
        });
        
        emit CauseCreated(causeCount, msg.sender, _receiver, _title);
        return causeCount;
    }
    
    // Deposit funds to the pool
    function deposit() public payable notPaused {
        require(msg.value >= MIN_DEPOSIT, "Deposit below minimum");
        deposits[msg.sender] += msg.value;
        totalPool += msg.value;
        
        emit FundsDeposited(msg.sender, msg.value);
    }
    
    // Vote for a cause (one vote per user per round, regardless of deposit amount)
    function vote(uint256 _causeId) public votingOpen notPaused {
        require(_causeId > 0 && _causeId <= causeCount, "Invalid cause ID");
        require(causes[_causeId].isActive, "Cause not active");
        require(deposits[msg.sender] >= MIN_DEPOSIT, "Must deposit minimum amount before voting");
        require(!hasVotedInRound[msg.sender][currentRound], "Already voted in this round");
        
        causes[_causeId].votes += 1;
        hasVotedInRound[msg.sender][currentRound] = true;
        hasVoted[msg.sender] = true; // Keep for backward compatibility
        
        emit VoteCast(msg.sender, _causeId);
    }
    
    // Get all causes
    function getAllCauses() public view returns (Cause[] memory) {
        Cause[] memory allCauses = new Cause[](causeCount);
        for (uint256 i = 1; i <= causeCount; i++) {
            allCauses[i - 1] = causes[i];
        }
        return allCauses;
    }
    
    // Get cause by ID
    function getCause(uint256 _causeId) public view returns (Cause memory) {
        require(_causeId > 0 && _causeId <= causeCount, "Invalid cause ID");
        return causes[_causeId];
    }
    
    // End voting and determine winner
    // Owner can end voting at any time (useful for demos/testing)
    function endVoting() public onlyOwner {
        require(votingActive, "Voting already ended");
        
        votingActive = false;
        
        uint256 winningCauseId = 0;
        uint256 maxVotes = 0;
        
        // Find cause with highest vote count
        // In case of tie, earliest cause (lowest ID) wins (deterministic)
        for (uint256 i = 1; i <= causeCount; i++) {
            if (causes[i].votes > maxVotes && causes[i].isActive) {
                maxVotes = causes[i].votes;
                winningCauseId = i;
            }
        }
        
        // Store winner ID in state variable
        winnerId = winningCauseId;
        
        // Only transfer if there's a winner with at least 1 vote and pool has funds
        if (winningCauseId > 0 && maxVotes > 0 && totalPool > 0) {
            address winnerReceiverAddress = causes[winningCauseId].receiver;
            uint256 prizeAmount = totalPool;
            totalPool = 0; // Reset pool before transfer to prevent reentrancy
            
            // Mark winner cause as inactive (fulfilled) - this removes it from active causes
            causes[winningCauseId].isActive = false;
            
            // Store winner information
            winnerReceiver = winnerReceiverAddress;
            winnerPrizeAmount = prizeAmount;
            
            (bool success, ) = payable(winnerReceiverAddress).call{value: prizeAmount}("");
            require(success, "Transfer failed");
            
            emit VotingEnded(winningCauseId, winnerReceiverAddress, prizeAmount);
        } else {
            // No votes cast or no winner, voting just ends
            winnerReceiver = address(0);
            winnerPrizeAmount = 0;
            emit VotingEnded(0, address(0), 0);
        }
    }
    
    // Withdraw deposit (only for users who did NOT vote in current round, after voting ends)
    function withdrawDeposit() public notPaused {
        require(!votingActive || block.timestamp > votingEndTime, "Voting still active");
        require(deposits[msg.sender] > 0, "No deposit to withdraw");
        require(!hasVotedInRound[msg.sender][currentRound], "Cannot withdraw: already voted in this round");
        
        uint256 amount = deposits[msg.sender];
        // Update state before external call (checks-effects-interactions pattern)
        deposits[msg.sender] = 0;
        totalPool -= amount; // Update total pool
        
        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "Transfer failed");
        
        emit FundsWithdrawn(msg.sender, amount);
    }
    
    // Get contract balance
    function getContractBalance() public view returns (uint256) {
        return address(this).balance;
    }
    
    // Check if voting has ended
    function hasVotingEnded() public view returns (bool) {
        return block.timestamp > votingEndTime || !votingActive;
    }
    
    // Start a new voting period (owner only)
    // Resets voting state but keeps causes and deposits
    // Users can vote again in the new round
    function startNewVotingPeriod(uint256 durationSeconds) public onlyOwner {
        require(!votingActive, "Voting is already active");
        require(durationSeconds > 0, "Duration must be greater than 0");
        
        currentRound++; // Increment round number
        votingActive = true;
        votingEndTime = block.timestamp + durationSeconds;
        // Note: hasVotedInRound is per-round, so users can vote again in new rounds
        // hasVoted mapping is kept for backward compatibility but not used for voting checks
    }
    
    // Deactivate a cause (only creator or owner)
    function deactivateCause(uint256 _causeId) public {
        require(_causeId > 0 && _causeId <= causeCount, "Invalid cause ID");
        require(causes[_causeId].isActive, "Cause already inactive");
        require(
            msg.sender == causes[_causeId].creator || msg.sender == owner,
            "Not authorized"
        );
        require(votingActive, "Cannot deactivate after voting ended");
        
        causes[_causeId].isActive = false;
    }
    
    // Emergency pause (owner only)
    function pause() public onlyOwner {
        paused = true;
    }
    
    // Unpause (owner only)
    function unpause() public onlyOwner {
        paused = false;
    }
    
    // Prevent direct ETH transfers (use deposit() instead)
    receive() external payable {
        revert("Use deposit() function");
    }
    
    fallback() external payable {
        revert("Use deposit() function");
    }
}

