#!/bin/bash

# Load environment variables from .env file
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

# Check if required variables are set
if [ -z "$MONAD_RPC_URL" ]; then
    echo "❌ Error: MONAD_RPC_URL not set in .env file"
    exit 1
fi

if [ -z "$PRIVATE_KEY" ]; then
    echo "❌ Error: PRIVATE_KEY not set in .env file"
    exit 1
fi

# Deploy contract
echo "🚀 Deploying CauseVote contract to Monad..."
echo ""

# Deploy and capture full output (use --legacy for chains that don't support EIP1559)
DEPLOY_OUTPUT=$(forge script scripts/DeployCauseVote.s.sol:DeployCauseVoteScript \
    --rpc-url "$MONAD_RPC_URL" \
    --broadcast \
    --legacy \
    --private-key "$PRIVATE_KEY" 2>&1)

# Show the output
echo "$DEPLOY_OUTPUT"
echo ""

# Extract contract address - try multiple patterns
CONTRACT_ADDRESS=""

# Try "CauseVote deployed to:" pattern
CONTRACT_ADDRESS=$(echo "$DEPLOY_OUTPUT" | grep "CauseVote deployed to:" | grep -oE "0x[a-fA-F0-9]{40}" | head -1)

# If not found, try "Contract Address:" pattern
if [ -z "$CONTRACT_ADDRESS" ]; then
    CONTRACT_ADDRESS=$(echo "$DEPLOY_OUTPUT" | grep "Contract Address:" | grep -oE "0x[a-fA-F0-9]{40}" | head -1)
fi

# If still not found, try "Deployed to:" pattern (from forge output)
if [ -z "$CONTRACT_ADDRESS" ]; then
    CONTRACT_ADDRESS=$(echo "$DEPLOY_OUTPUT" | grep -i "Deployed to:" | grep -oE "0x[a-fA-F0-9]{40}" | head -1)
fi

# If still not found, look for any address after successful deployment
if [ -z "$CONTRACT_ADDRESS" ]; then
    # Look for address in the logs section
    CONTRACT_ADDRESS=$(echo "$DEPLOY_OUTPUT" | grep -A 5 "Deployment successful" | grep -oE "0x[a-fA-F0-9]{40}" | head -1)
fi

if [ -n "$CONTRACT_ADDRESS" ]; then
    echo ""
    echo "📝 Saving contract address to frontend..."
    cat > frontend/src/contractAddress.json << EOF
{
  "address": "$CONTRACT_ADDRESS",
  "network": "monad",
  "deployedAt": "$(date -u +"%Y-%m-%dT%H:%M:%SZ")"
}
EOF
    echo "✅ Contract address saved to frontend/src/contractAddress.json"
    echo "📍 Address: $CONTRACT_ADDRESS"
    echo ""
    echo "🔍 Verifying deployment..."
    CODE=$(cast code "$CONTRACT_ADDRESS" --rpc-url "$MONAD_RPC_URL" 2>/dev/null)
    if [ "$CODE" != "0x" ] && [ -n "$CODE" ]; then
        echo "✅ Contract verified on-chain! Deployment successful."
    else
        echo "⚠️  Contract code not found yet. It may take a moment to propagate."
    fi
else
    echo ""
    echo "⚠️  Could not extract contract address automatically"
    echo "💡 Please check the deployment output above and manually find the contract address"
    echo "💡 Look for a line containing 'CauseVote deployed to:' or 'Contract Address:'"
fi
