#!/bin/bash

# Load environment variables from .env file
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

# Check if PRIVATE_KEY is set
if [ -z "$PRIVATE_KEY" ]; then
    echo "❌ Error: PRIVATE_KEY not set in .env file"
    echo "💡 For local testing, you can use any private key (e.g., from anvil)"
    exit 1
fi

# Deploy contract to local anvil
echo "🚀 Deploying CauseVote contract to local Anvil..."
forge script scripts/DeployCauseVote.s.sol:DeployCauseVoteScript \
    --rpc-url http://127.0.0.1:8545 \
    --broadcast \
    --private-key "$PRIVATE_KEY"

