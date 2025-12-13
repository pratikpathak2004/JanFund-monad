import { useState } from 'react';
import { connectWallet, getContract, formatAddress } from '../utils/contract';

function Web3Connection({ onConnect, account }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConnect = async () => {
    try {
      setLoading(true);
      setError('');
      
      console.log('Connecting wallet...');
      const connectedAccount = await connectWallet();
      console.log('Account connected:', connectedAccount);
      
      if (!connectedAccount) {
        throw new Error('No account connected. Please approve the connection in MetaMask.');
      }
      
      console.log('Loading contract...');
      const contract = await getContract();
      console.log('Contract loaded:', contract);
      
      if (!contract) {
        throw new Error('Failed to load contract. Please check if the contract is deployed.');
      }
      
      console.log('Calling onConnect...');
      if (onConnect) {
        onConnect(connectedAccount, contract);
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to connect wallet';
      setError(errorMessage);
      console.error('Web3Connection error:', err);
      // Don't call onConnect with null on error - let user retry
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {account ? (
        <div className="account-info" style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '12px',
          padding: '10px 20px',
          color: 'white',
          fontWeight: '600'
        }}>
          ✓ {formatAddress(account)}
        </div>
      ) : (
        <button 
          className="button" 
          onClick={handleConnect}
          disabled={loading}
        >
          {loading ? 'Connecting...' : 'Connect Wallet'}
        </button>
      )}
      {error && <div className="error">{error}</div>}
    </div>
  );
}

export default Web3Connection;

