const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up JanFund project...\n');

// Check if .env exists
const envPath = path.join(__dirname, '..', '.env');
const envExamplePath = path.join(__dirname, '..', '.env.example');

if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  console.log('📝 Creating .env file from .env.example...');
  fs.copyFileSync(envExamplePath, envPath);
  console.log('✅ .env file created. Please edit it with your private key and RPC URL.\n');
} else if (fs.existsSync(envPath)) {
  console.log('✅ .env file already exists.\n');
} else {
  console.log('⚠️  .env.example not found. You may need to create .env manually.\n');
}

// Check if contract address file exists
const contractAddressPath = path.join(__dirname, '..', 'frontend', 'src', 'contractAddress.json');
if (!fs.existsSync(contractAddressPath)) {
  console.log('📝 Creating contractAddress.json...');
  const defaultAddress = {
    address: "0x0000000000000000000000000000000000000000",
    network: "monad",
    deployedAt: ""
  };
  fs.writeFileSync(contractAddressPath, JSON.stringify(defaultAddress, null, 2));
  console.log('✅ contractAddress.json created.\n');
}

console.log('✨ Setup complete!\n');
console.log('Next steps:');
console.log('1. Edit .env with your private key and Monad RPC URL');
console.log('2. Run: npm run build-contract');
console.log('3. Run: npm run deploy');
console.log('4. Run: npm run frontend\n');


