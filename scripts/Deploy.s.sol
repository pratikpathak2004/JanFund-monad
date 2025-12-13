// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script, console} from "forge-std/Script.sol";
import {VotingPool} from "../contracts/VotingPool.sol";

contract DeployScript is Script {
    function run() external returns (address) {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        VotingPool votingPool = new VotingPool();
        
        console.log("VotingPool deployed to:", address(votingPool));
        console.log("Deployer address:", msg.sender);
        console.log("Chain ID:", block.chainid);
        
        vm.stopBroadcast();
        
        // Write address to file for frontend
        string memory addressStr = vm.toString(address(votingPool));
        string memory chainIdStr = vm.toString(block.chainid);
        string memory timestampStr = vm.toString(block.timestamp);
        
        string memory json = string.concat(
            '{\n',
            '  "address": "', addressStr, '",\n',
            '  "network": "', chainIdStr, '",\n',
            '  "deployedAt": "', timestampStr, '"\n',
            '}'
        );
        
        vm.writeFile("./frontend/src/contractAddress.json", json);
        console.log("\nContract address saved to frontend/src/contractAddress.json");
        console.log("Copy this address:", addressStr);
        
        return address(votingPool);
    }
}

