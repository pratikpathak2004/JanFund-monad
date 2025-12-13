import { useState, useEffect } from 'react';
import { ArrowDownCircle, AlertCircle, Clock } from 'lucide-react';
import { formatEther, retryWithBackoff, isRateLimitedError } from '../utils/contract';

function WithdrawDeposit({ contract, account, onSuccess }) {
  const [deposit, setDeposit] = useState('0');
  const [hasVoted, setHasVoted] = useState(false);
  const [votingActive, setVotingActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (contract && account) {
      // Delay to prevent rate limiting
      const timer = setTimeout(() => loadUserInfo(), 1200);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract, account]);

  const loadUserInfo = async () => {
    try {
      const userDeposit = await retryWithBackoff(() => contract.deposits(account));
      const active = await retryWithBackoff(() => contract.votingActive());
      const currentRound = await retryWithBackoff(() => contract.currentRound());
      const voted = await retryWithBackoff(() => contract.hasVotedInRound(account, currentRound));
      setDeposit(formatEther(userDeposit));
      setHasVoted(voted);
      setVotingActive(active);
    } catch (error) {
      if (isRateLimitedError(error)) {
        // Silently retry - rate limits are expected
        setTimeout(() => {
          if (contract && account) loadUserInfo();
        }, 5000);
      } else {
        console.error('Error loading user info:', error);
      }
    }
  };

  const handleWithdraw = async () => {
    if (parseFloat(deposit) <= 0) {
      setMessage('No deposit to withdraw');
      return;
    }

    if (hasVoted) {
      setMessage('Cannot withdraw: You have already voted. Deposits from voters go to the pool.');
      return;
    }

    if (votingActive) {
      // Check if voting period has ended
      try {
        const votingEndTime = await contract.votingEndTime();
        const now = Math.floor(Date.now() / 1000);
        if (now <= Number(votingEndTime)) {
          setMessage('Cannot withdraw: Voting is still active. Wait for voting to end.');
          return;
        }
      } catch (error) {
        console.error('Error checking voting status:', error);
      }
    }

    try {
      setLoading(true);
      setMessage('');
      const tx = await contract.withdrawDeposit();
      await tx.wait();
      setMessage('Deposit withdrawn successfully!');
      loadUserInfo();
      if (onSuccess) onSuccess();
    } catch (error) {
      if (error?.code === 4001 || error?.message?.includes('user rejected') || error?.message?.includes('denied')) {
        setMessage('Transaction cancelled');
      } else if (isRateLimitedError(error)) {
        setMessage('Network is busy. Please try again in a moment.');
      } else {
        setMessage(error.message || 'Failed to withdraw deposit');
        if (!isRateLimitedError(error)) {
          console.error(error);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const canWithdraw = parseFloat(deposit) > 0 && !hasVoted && !votingActive;

  if (parseFloat(deposit) === 0) {
    return null; // Don't show if no deposit
  }

  return (
    <div className="card">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <ArrowDownCircle size={24} color="#00ffff" />
        Withdraw Deposit
      </h2>
      <p style={{ marginBottom: '15px', color: 'rgba(255, 255, 255, 0.7)' }}>
        Your deposit: <strong style={{ color: '#00ffff' }}>{deposit} MON</strong>
        {hasVoted && (
          <span style={{ color: '#ff4444', marginLeft: '10px', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
            <AlertCircle size={16} />
            You voted, so your deposit is part of the pool
          </span>
        )}
        {!hasVoted && votingActive && (
          <span style={{ color: '#ffaa00', marginLeft: '10px', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
            <Clock size={16} />
            Wait for voting to end to withdraw
          </span>
        )}
      </p>
      
      {canWithdraw && (
        <button
          className="button button-secondary"
          onClick={handleWithdraw}
          disabled={loading}
        >
          {loading ? 'Withdrawing...' : 'Withdraw Deposit'}
        </button>
      )}
      
      {message && (
        <div className={message.includes('success') ? 'success' : 'error'}>
          {message}
        </div>
      )}
    </div>
  );
}

export default WithdrawDeposit;
