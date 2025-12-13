const fs = require('fs');
const path = require('path');

// Read the compiled contract artifact from Foundry
// Change this to the contract you want to extract ABI from
const contractName = process.env.CONTRACT_NAME || 'CauseVote';
const artifactPath = path.join(__dirname, `../out/${contractName}.sol/${contractName}.json`);

if (!fs.existsSync(artifactPath)) {
  console.error(`Contract ${contractName} not compiled yet. Run: forge build`);
  process.exit(1);
}

const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
const abi = artifact.abi;

// Write ABI to frontend
const abiFileName = contractName === 'CauseVote' ? 'CauseVoteABI.json' : 'VotingPoolABI.json';
const frontendABIPath = path.join(__dirname, `../frontend/src/utils/${abiFileName}`);
fs.writeFileSync(frontendABIPath, JSON.stringify(abi, null, 2));

console.log(`✅ ABI extracted successfully to frontend/src/utils/${abiFileName}`);
