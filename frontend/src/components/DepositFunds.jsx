import { useState, useEffect } from 'react';
import { DollarSign } from 'lucide-react';
import { parseEther, formatEther, getExplorerUrl, retryWithBackoff, isRateLimitedError } from '../utils/contract';

function DepositFunds({ contract, account, onSuccess }) {
  const [amount, setAmount] = useState('');
  const [deposit, setDeposit] = useState('0');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (contract && account) {
      // Delay to prevent rate limiting
      const timer = setTimeout(() => loadDeposit(), 1000);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract, account]);

  const loadDeposit = async () => {
    if (!contract || !account) return;
    try {
      const userDeposit = await retryWithBackoff(() => contract.deposits(account));
      setDeposit(formatEther(userDeposit));
    } catch (error) {
      if (isRateLimitedError(error)) {
        // Silently retry - rate limits are expected
        setTimeout(() => {
          if (contract && account) loadDeposit();
        }, 5000);
      } else {
        console.error('Error loading deposit:', error);
      }
    }
  };

  const handleDeposit = async (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      setMessage('Please enter a valid amount');
      return;
    }
    
    // Check minimum deposit (0.001 MON)
    if (parseFloat(amount) < 0.001) {
      setMessage('Minimum deposit is 0.001 MON');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      const tx = await contract.deposit({
        value: parseEther(amount)
      });
      const receipt = await tx.wait();
      const txHash = receipt.hash;
      setMessage(`Funds deposited successfully! Transaction: ${txHash.slice(0, 10)}...`);
      setAmount('');
      loadDeposit();
      if (onSuccess) onSuccess();
    } catch (error) {
      if (error?.code === 4001 || error?.message?.includes('user rejected') || error?.message?.includes('denied')) {
        setMessage('Transaction cancelled');
      } else if (isRateLimitedError(error)) {
        setMessage('Network is busy. Please try again in a moment.');
      } else {
        setMessage(error.message || 'Failed to deposit funds');
        if (!isRateLimitedError(error)) {
          console.error(error);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <DollarSign size={24} color="#00ffff" />
        Deposit Funds
      </h2>
      <p style={{ marginBottom: '15px', color: 'rgba(255, 255, 255, 0.7)' }}>
        Your current deposit: <strong style={{ color: '#00ffff' }}>{deposit} MON</strong>
      </p>
      <form onSubmit={handleDeposit}>
        <div className="input-group">
          <label>Amount (MON)</label>
          <input
            type="number"
            step="0.001"
            min="0.001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.001"
            required
          />
          <small style={{ color: 'rgba(255, 255, 255, 0.5)', marginTop: '5px', display: 'block' }}>
            Minimum deposit: 0.001 MON
          </small>
        </div>
        <button 
          type="submit" 
          className="button"
          disabled={loading}
        >
          {loading ? 'Depositing...' : 'Deposit'}
        </button>
      </form>
      {message && (
        <div className={message.includes('success') ? 'success' : 'error'}>
          {message}
        </div>
      )}
    </div>
  );
}

export default DepositFunds;

