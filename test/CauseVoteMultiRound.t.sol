// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {CauseVote} from "../contracts/CauseVote.sol";

contract CauseVoteMultiRoundTest is Test {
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

    function testUserCanVoteInMultipleRounds() public {
        // Round 1: Create cause and vote
        vm.prank(causeCreator);
        uint256 causeId1 = causeVote.createCause("Cause 1", "Desc 1", "Medical", receiver1);
        
        vm.deal(user1, 10 ether);
        vm.prank(user1);
        causeVote.deposit{value: 1 ether}();
        
        // User votes in round 1
        vm.prank(user1);
        causeVote.vote(causeId1);
        
        // Verify vote counted
        CauseVote.Cause memory cause = causeVote.getCause(causeId1);
        assertEq(cause.votes, 1, "Should have 1 vote in round 1");
        assertTrue(causeVote.hasVotedInRound(user1, 1), "User should have voted in round 1");
        
        // End round 1
        causeVote.endVoting();
        
        // Start round 2
        causeVote.startNewVotingPeriod(VOTING_DURATION);
        
        // Create new cause for round 2
        vm.prank(causeCreator);
        uint256 causeId2 = causeVote.createCause("Cause 2", "Desc 2", "Education", receiver2);
        
        // User should be able to vote again in round 2
        assertFalse(causeVote.hasVotedInRound(user1, 2), "User should NOT have voted in round 2 yet");
        
        vm.prank(user1);
        causeVote.vote(causeId2);
        
        // Verify vote counted in round 2
        cause = causeVote.getCause(causeId2);
        assertEq(cause.votes, 1, "Should have 1 vote in round 2");
        assertTrue(causeVote.hasVotedInRound(user1, 2), "User should have voted in round 2");
        
        // Verify round 1 vote still exists
        assertTrue(causeVote.hasVotedInRound(user1, 1), "User should still show as voted in round 1");
    }

    function testUserCannotVoteTwiceInSameRound() public {
        vm.prank(causeCreator);
        uint256 causeId1 = causeVote.createCause("Cause 1", "Desc 1", "Medical", receiver1);
        vm.prank(causeCreator);
        uint256 causeId2 = causeVote.createCause("Cause 2", "Desc 2", "Education", receiver2);
        
        vm.deal(user1, 10 ether);
        vm.prank(user1);
        causeVote.deposit{value: 1 ether}();
        
        // Vote for cause 1
        vm.prank(user1);
        causeVote.vote(causeId1);
        
        // Try to vote again in same round - should fail
        vm.prank(user1);
        vm.expectRevert("Already voted in this round");
        causeVote.vote(causeId2);
    }

    function testRoundIncrements() public {
        assertEq(causeVote.currentRound(), 1, "Should start at round 1");
        
        causeVote.endVoting();
        causeVote.startNewVotingPeriod(VOTING_DURATION);
        
        assertEq(causeVote.currentRound(), 2, "Should be round 2");
        
        causeVote.endVoting();
        causeVote.startNewVotingPeriod(VOTING_DURATION);
        
        assertEq(causeVote.currentRound(), 3, "Should be round 3");
    }
}

