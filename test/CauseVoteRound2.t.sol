// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {CauseVote} from "../contracts/CauseVote.sol";

contract CauseVoteRound2Test is Test {
    CauseVote public causeVote;
    address public user1 = address(1);
    address public user2 = address(2);
    address public user3 = address(3);
    address public causeCreator = address(4);
    address public receiver1 = address(5);
    address public receiver2 = address(6);
    address public receiver3 = address(7);
    
    uint256 public constant VOTING_DURATION = 7 days;

    function setUp() public {
        causeVote = new CauseVote(VOTING_DURATION);
    }

    function testWinnerRemovedNonWinnersRemain() public {
        // Create 3 causes
        vm.prank(causeCreator);
        uint256 causeId1 = causeVote.createCause("Cause 1", "Desc 1", "Medical", receiver1);
        
        vm.prank(causeCreator);
        uint256 causeId2 = causeVote.createCause("Cause 2", "Desc 2", "Education", receiver2);
        
        vm.prank(causeCreator);
        uint256 causeId3 = causeVote.createCause("Cause 3", "Desc 3", "NGO", receiver3);
        
        // Users deposit and vote - causeId1 wins
        vm.deal(user1, 10 ether);
        vm.deal(user2, 10 ether);
        vm.deal(user3, 10 ether);
        
        vm.prank(user1);
        causeVote.deposit{value: 1 ether}();
        vm.prank(user1);
        causeVote.vote(causeId1);
        
        vm.prank(user2);
        causeVote.deposit{value: 1 ether}();
        vm.prank(user2);
        causeVote.vote(causeId1); // causeId1 wins with 2 votes
        
        vm.prank(user3);
        causeVote.deposit{value: 1 ether}();
        vm.prank(user3);
        causeVote.vote(causeId2); // causeId2 gets 1 vote
        
        // End voting
        causeVote.endVoting();
        
        // Check: Winner (causeId1) should be inactive
        CauseVote.Cause memory winner = causeVote.getCause(causeId1);
        assertFalse(winner.isActive, "Winner should be inactive");
        assertEq(causeVote.winnerId(), causeId1, "Winner ID should be set");
        
        // Check: Non-winners (causeId2, causeId3) should still be active
        CauseVote.Cause memory nonWinner1 = causeVote.getCause(causeId2);
        CauseVote.Cause memory nonWinner2 = causeVote.getCause(causeId3);
        assertTrue(nonWinner1.isActive, "Non-winner causeId2 should still be active");
        assertTrue(nonWinner2.isActive, "Non-winner causeId3 should still be active");
        
        // Start new voting period
        causeVote.startNewVotingPeriod(VOTING_DURATION);
        
        // Check: Non-winners are still active and can receive votes
        nonWinner1 = causeVote.getCause(causeId2);
        nonWinner2 = causeVote.getCause(causeId3);
        assertTrue(nonWinner1.isActive, "Non-winner should still be active after new period");
        assertTrue(nonWinner2.isActive, "Non-winner should still be active after new period");
        
        // New user can vote on non-winners
        address user4 = address(8);
        vm.deal(user4, 10 ether);
        vm.prank(user4);
        causeVote.deposit{value: 1 ether}();
        vm.prank(user4);
        causeVote.vote(causeId2); // Can vote on non-winner
        
        nonWinner1 = causeVote.getCause(causeId2);
        assertEq(nonWinner1.votes, 2, "Non-winner should have 2 votes now (1 from round 1, 1 from round 2)");
    }
}

