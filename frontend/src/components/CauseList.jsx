import { useState, useEffect } from 'react';
import { List, CheckCircle2 } from 'lucide-react';
import { formatEther, formatAddress, retryWithBackoff, isRateLimitedError } from '../utils/contract';

function CauseList({ causes, contract, account, loading, onVote }) {
  const [voting, setVoting] = useState({});
  const [userDeposits, setUserDeposits] = useState('0');
  const [hasVoted, setHasVoted] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (contract && account) {
      // Delay to prevent rate limiting
      const timer = setTimeout(() => loadUserInfo(), 800);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract, account]);

  const loadUserInfo = async () => {
    try {
      const deposit = await retryWithBackoff(() => contract.deposits(account));
      setUserDeposits(formatEther(deposit));
      // Check if user voted in current round
      const currentRound = await retryWithBackoff(() => contract.currentRound());
      const voted = await retryWithBackoff(() => contract.hasVotedInRound(account, currentRound));
      setHasVoted(voted);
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

  const handleVote = async (causeId) => {
    if (hasVoted) {
      setMessage('You have already voted!');
      return;
    }

    if (parseFloat(userDeposits) <= 0) {
      setMessage('You must deposit funds before voting');
      return;
    }

    try {
      setVoting({ ...voting, [causeId]: true });
      setMessage('');
      const causeIdNum = typeof causeId === 'string' ? parseInt(causeId, 10) : causeId;
      const tx = await contract.vote(causeIdNum);
      const receipt = await tx.wait();
      const txHash = receipt.hash;
      setMessage(`Successfully voted! Transaction: ${txHash.slice(0, 10)}...`);
      setHasVoted(true);
      loadUserInfo();
      if (onVote) onVote();
    } catch (error) {
      if (error?.code === 4001 || error?.message?.includes('user rejected') || error?.message?.includes('denied')) {
        setMessage('Transaction cancelled');
      } else if (isRateLimitedError(error)) {
        setMessage('Network is busy. Please try again in a moment.');
      } else {
        setMessage(error.message || 'Failed to vote');
        if (!isRateLimitedError(error)) {
          console.error(error);
        }
      }
    } finally {
      setVoting({ ...voting, [causeId]: false });
    }
  };

  if (loading) {
    return <div className="loading">Loading causes...</div>;
  }

  if (causes.length === 0 && !loading) {
    return (
      <div className="card">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <List size={24} color="#00ffff" />
          Active Causes
        </h2>
        <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.6)', padding: '20px' }}>
          No active causes available. Create a new cause to get started!
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <List size={24} color="#00ffff" />
          Active Causes ({causes.length})
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span>Your available deposit: <strong style={{ color: '#00ffff' }}>{userDeposits} MON</strong></span>
          {hasVoted && (
            <span style={{ color: '#00ff00', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <CheckCircle2 size={16} />
              You have voted
            </span>
          )}
        </p>
        {message && (
          <div className={message.includes('Successfully') ? 'success' : 'error'}>
            {message}
          </div>
        )}
      </div>

      {causes.length === 0 ? (
        <div className="card">
          <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.6)', padding: '20px' }}>
            No active causes available. Create a new cause to get started!
          </p>
        </div>
      ) : (
        causes.map((cause) => (
          <div key={cause.id} className="cause-card">
            <div className="cause-header">
              <div>
                <h3 className="cause-title">{cause.title}</h3>
                <span className="cause-category">{cause.category}</span>
              </div>
              <div className="votes-display">
                {cause.votes} votes
              </div>
            </div>
            
            <p className="cause-description">{cause.description}</p>
            
            <div className="cause-stats">
              <div>
                <small style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                  Created by: {formatAddress(cause.creator)}<br />
                  Receiver: {formatAddress(cause.receiver)}
                </small>
              </div>
              <div className="vote-section">
                <button
                  className="vote-button"
                  onClick={() => handleVote(cause.id)}
                  disabled={voting[cause.id] || !cause.isActive || hasVoted}
                >
                  {voting[cause.id] ? 'Voting...' : hasVoted ? 'Already Voted' : 'Vote'}
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default CauseList;

