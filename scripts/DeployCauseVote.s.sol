// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script, console} from "forge-std/Script.sol";
import {CauseVote} from "../contracts/CauseVote.sol";

contract DeployCauseVoteScript is Script {
    function run() external returns (address) {
        // Private key is passed via --private-key flag
        vm.startBroadcast();

        // Set voting duration: 7 days = 604800 seconds
        // For hackathon demo, you might want shorter: 1 hour = 3600, 1 day = 86400
        uint256 votingDuration = 7 days; // Change this as needed
        
        CauseVote causeVote = new CauseVote(votingDuration);
        
        console.log("CauseVote deployed to:", address(causeVote));
        console.log("Deployer address:", msg.sender);
        console.log("Chain ID:", block.chainid);
        console.log("Voting duration:", votingDuration, "seconds");
        console.log("Voting ends at timestamp:", causeVote.votingEndTime());
        
        vm.stopBroadcast();
        
        console.log("\nDeployment successful!");
        console.log("Contract Address:", address(causeVote));
        console.log("Network: Monad Testnet (Chain ID:", block.chainid, ")");
        console.log("\nCopy the address above to frontend/src/contractAddress.json");
        
        return address(causeVote);
    }
}

