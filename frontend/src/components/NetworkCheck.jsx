import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

const MONAD_TESTNET_CHAIN_ID = '0x279f'; // 10143 in hex

function NetworkCheck({ account }) {
  const [wrongNetwork, setWrongNetwork] = useState(false);
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    if (account && window.ethereum) {
      checkNetwork();
      // Listen for network changes
      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, [account]);

  const checkNetwork = async () => {
    try {
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      setWrongNetwork(chainId !== MONAD_TESTNET_CHAIN_ID);
    } catch (error) {
      console.error('Error checking network:', error);
    }
  };

  const switchToMonad = async () => {
    try {
      setSwitching(true);
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: MONAD_TESTNET_CHAIN_ID }],
      });
    } catch (switchError) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: MONAD_TESTNET_CHAIN_ID,
                chainName: 'Monad Testnet',
                nativeCurrency: {
                  name: 'MON',
                  symbol: 'MON',
                  decimals: 18,
                },
                rpcUrls: ['https://testnet-rpc.monad.xyz'],
                blockExplorerUrls: null,
              },
            ],
          });
        } catch (addError) {
          console.error('Error adding network:', addError);
        }
      } else {
        console.error('Error switching network:', switchError);
      }
    } finally {
      setSwitching(false);
    }
  };

  if (!wrongNetwork || !account) {
    return null;
  }

  return (
    <div className="card" style={{ 
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
      color: 'white',
      border: '2px solid #ff4757'
    }}>
      <h2 style={{ color: 'white', marginBottom: '10px' }}>⚠️ Wrong Network</h2>
      <p style={{ marginBottom: '15px' }}>
        Please switch to <strong>Monad Testnet</strong> to use this app.
      </p>
      <button
        className="button"
        onClick={switchToMonad}
        disabled={switching}
        style={{ background: 'white', color: '#ff6b6b' }}
      >
        {switching ? 'Switching...' : 'Switch to Monad Testnet'}
      </button>
    </div>
  );
}

export default NetworkCheck;

