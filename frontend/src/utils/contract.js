import { ethers } from 'ethers';
import contractAddress from '../contractAddress.json';
import CauseVoteABI from './CauseVoteABI.json';

export const getContract = async () => {
  if (typeof window.ethereum === 'undefined') {
    throw new Error('Please install MetaMask or another Web3 wallet');
  }

  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    
    if (!contractAddress || !contractAddress.address) {
      throw new Error('Contract address not found. Please deploy the contract first.');
    }
    
    const contract = new ethers.Contract(
      contractAddress.address,
      CauseVoteABI,
      signer
    );

    return contract;
  } catch (error) {
    console.error('Error creating contract:', error);
    throw new Error(`Failed to load contract: ${error.message}`);
  }
};

export const connectWallet = async () => {
  if (typeof window.ethereum === 'undefined') {
    throw new Error('Please install MetaMask or another Web3 wallet');
  }

  const accounts = await window.ethereum.request({
    method: 'eth_requestAccounts',
  });

  return accounts[0];
};

export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const getExplorerUrl = (txHash) => {
  // Monad testnet explorer (update when available)
  return `https://testnet-explorer.monad.xyz/tx/${txHash}`;
};

export const formatEther = (value) => {
  return ethers.formatEther(value || '0');
};

export const parseEther = (value) => {
  return ethers.parseEther(value.toString());
};

// Retry logic for rate-limited requests
export const retryWithBackoff = async (fn, maxRetries = 3, baseDelay = 2000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      const isRateLimited = 
        error?.code === -32005 ||
        error?.message?.includes('rate limit') ||
        error?.message?.includes('rate limited') ||
        (error?.code === 'CALL_EXCEPTION' && error?.reason === null);
      
      if (isRateLimited && i < maxRetries - 1) {
        const delay = baseDelay * Math.pow(2, i); // Exponential backoff: 2s, 4s, 8s
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
};

// Check if error is rate limiting
export const isRateLimitedError = (error) => {
  return (
    error?.code === -32005 ||
    error?.message?.includes('rate limit') ||
    error?.message?.includes('rate limited') ||
    (error?.code === 'CALL_EXCEPTION' && error?.reason === null)
  );
};

