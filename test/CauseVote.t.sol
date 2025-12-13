// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {CauseVote} from "../contracts/CauseVote.sol";

contract CauseVoteTest is Test {
    CauseVote public causeVote;
    address public user1 = address(1);
    address public user2 = address(2);
    address public causeCreator = address(3);
    address public receiver1 = address(4);
    address public receiver2 = address(5);
    
    uint256 public constant VOTING_DURATION = 7 days;

    function setUp() public {
        causeVote = new CauseVote(VOTING_DURATION);
    }

    function testDeploy() public {
        assertTrue(address(causeVote) != address(0));
        assertTrue(causeVote.votingActive());
        assertEq(causeVote.owner(), address(this));
    }

    function testCreateCause() public {
        vm.prank(causeCreator);
        uint256 causeId = causeVote.createCause(
            "Test Cause",
            "This is a test cause",
            "Medical",
            receiver1
        );
        
        assertEq(causeId, 1);
        
        CauseVote.Cause memory cause = causeVote.getCause(causeId);
        assertEq(cause.title, "Test Cause");
        assertEq(cause.description, "This is a test cause");
        assertEq(cause.category, "Medical");
        assertEq(cause.creator, causeCreator);
        assertEq(cause.receiver, receiver1);
        assertEq(cause.votes, 0);
    }

    function testDepositFunds() public {
        vm.deal(user1, 10 ether);
        vm.prank(user1);
        causeVote.deposit{value: 5 ether}();
        
        assertEq(causeVote.deposits(user1), 5 ether);
        assertEq(causeVote.totalPool(), 5 ether);
    }

    function test_RevertWhen_DepositBelowMinimum() public {
        vm.deal(user1, 10 ether);
        vm.prank(user1);
        vm.expectRevert("Deposit below minimum");
        causeVote.deposit{value: 0.0001 ether}(); // Below 0.001 ether minimum
    }

    function testVote() public {
        // Create a cause
        vm.prank(causeCreator);
        uint256 causeId = causeVote.createCause(
            "Test Cause",
            "Test Description",
            "Education",
            receiver1
        );
        
        // Deposit funds (must be >= 0.001 ether)
        vm.deal(user1, 10 ether);
        vm.prank(user1);
        causeVote.deposit{value: 3 ether}();
        
        // Vote (one vote regardless of deposit amount)
        vm.prank(user1);
        causeVote.vote(causeId);
        
        CauseVote.Cause memory cause = causeVote.getCause(causeId);
        assertEq(cause.votes, 1);
        assertTrue(causeVote.hasVoted(user1));
    }

    function test_RevertWhen_VotingWithoutDeposit() public {
        vm.prank(causeCreator);
        uint256 causeId = causeVote.createCause(
            "Test Cause",
            "Test Description",
            "NGO",
            receiver1
        );
        
        vm.prank(user1);
        // This should fail - no deposit
        vm.expectRevert();
        causeVote.vote(causeId);
    }

    function test_RevertWhen_VotingTwice() public {
        vm.prank(causeCreator);
        uint256 causeId = causeVote.createCause(
            "Test Cause",
            "Test Description",
            "NGO",
            receiver1
        );
        
        vm.deal(user1, 10 ether);
        vm.prank(user1);
        causeVote.deposit{value: 3 ether}();
        
        vm.prank(user1);
        causeVote.vote(causeId);
        
        // Try to vote again - should fail
        vm.prank(user1);
        vm.expectRevert();
        causeVote.vote(causeId);
    }

    function testEndVotingAndTransfer() public {
        // Create two causes
        vm.prank(causeCreator);
        uint256 causeId1 = causeVote.createCause("Cause 1", "Desc 1", "Medical", receiver1);
        
        vm.prank(causeCreator);
        uint256 causeId2 = causeVote.createCause("Cause 2", "Desc 2", "Education", receiver2);
        
        // Users deposit and vote - make causeId1 win with 2 votes
        vm.deal(user1, 10 ether);
        vm.deal(user2, 10 ether);
        address user3 = address(6);
        vm.deal(user3, 10 ether);
        
        vm.prank(user1);
        causeVote.deposit{value: 5 ether}();
        vm.prank(user1);
        causeVote.vote(causeId1);
        
        vm.prank(user2);
        causeVote.deposit{value: 3 ether}();
        vm.prank(user2);
        causeVote.vote(causeId1); // Also vote for causeId1
        
        vm.prank(user3);
        causeVote.deposit{value: 2 ether}();
        vm.prank(user3);
        causeVote.vote(causeId2);
        
        // Fast forward time
        vm.warp(block.timestamp + VOTING_DURATION + 1);
        
        uint256 receiver1BalanceBefore = receiver1.balance;
        uint256 totalPoolBefore = causeVote.totalPool();
        
        // End voting
        causeVote.endVoting();
        
        // Check winner - causeId1 should win with 2 votes vs 1
        assertEq(causeVote.totalPool(), 0); // Pool should be transferred
        assertEq(receiver1.balance, receiver1BalanceBefore + totalPoolBefore); // Winner receives all funds
        assertFalse(causeVote.votingActive()); // Voting should be disabled
    }

    function testWithdrawDeposit() public {
        vm.deal(user1, 10 ether);
        vm.prank(user1);
        causeVote.deposit{value: 5 ether}();
        
        // User did NOT vote, so can withdraw after voting ends
        vm.warp(block.timestamp + VOTING_DURATION + 1);
        
        uint256 balanceBefore = user1.balance;
        vm.prank(user1);
        causeVote.withdrawDeposit();
        
        assertEq(user1.balance, balanceBefore + 5 ether);
        assertEq(causeVote.deposits(user1), 0);
    }

    function test_RevertWhen_WithdrawingAfterVoting() public {
        vm.prank(causeCreator);
        uint256 causeId = causeVote.createCause("Test", "Desc", "Medical", receiver1);
        
        vm.deal(user1, 10 ether);
        vm.prank(user1);
        causeVote.deposit{value: 5 ether}();
        
        vm.prank(user1);
        causeVote.vote(causeId);
        
        // Fast forward
        vm.warp(block.timestamp + VOTING_DURATION + 1);
        
        // Should fail - user voted, cannot withdraw
        vm.prank(user1);
        vm.expectRevert();
        causeVote.withdrawDeposit();
    }

    function testGetAllCauses() public {
        vm.prank(causeCreator);
        causeVote.createCause("Cause 1", "Desc 1", "Medical", receiver1);
        
        vm.prank(causeCreator);
        causeVote.createCause("Cause 2", "Desc 2", "Education", receiver2);
        
        CauseVote.Cause[] memory causes = causeVote.getAllCauses();
        assertEq(causes.length, 2);
        assertEq(causes[0].title, "Cause 1");
        assertEq(causes[1].title, "Cause 2");
    }
}

