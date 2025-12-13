import { useState, useEffect } from 'react';
import { Clock, Trophy, Play, RefreshCw } from 'lucide-react';
import { formatEther, formatAddress, retryWithBackoff, isRateLimitedError } from '../utils/contract';

function VotingStatus({ contract, account, onVotingEnded }) {
  const [votingActive, setVotingActive] = useState(true);
  const [votingEndTime, setVotingEndTime] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState('');
  const [isOwner, setIsOwner] = useState(false);
  const [totalPool, setTotalPool] = useState('0');
  const [currentRound, setCurrentRound] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (contract && account) {
      // Stagger calls to prevent rate limiting
      const timer1 = setTimeout(() => loadVotingStatus(), 200);
      const timer2 = setTimeout(() => checkOwner(), 400);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract, account]);

  useEffect(() => {
    if (votingEndTime > 0) {
      const interval = setInterval(() => {
        updateTimeRemaining();
      }, 1000);
      return () => clearInterval(interval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [votingEndTime]);

  const loadVotingStatus = async () => {
    try {
      const active = await retryWithBackoff(() => contract.votingActive());
      const endTime = await retryWithBackoff(() => contract.votingEndTime());
      const pool = await retryWithBackoff(() => contract.totalPool());
      const ownerAddress = await retryWithBackoff(() => contract.owner());
      const round = await retryWithBackoff(() => contract.currentRound());
      
      setVotingActive(active);
      setVotingEndTime(Number(endTime));
      setTotalPool(formatEther(pool));
      setCurrentRound(Number(round));
      setIsOwner(account.toLowerCase() === ownerAddress.toLowerCase());
      
      updateTimeRemaining();
    } catch (error) {
      if (isRateLimitedError(error)) {
        // Silently retry - don't spam console
        setTimeout(() => {
          if (contract && account) loadVotingStatus();
        }, 5000);
      } else {
        // Only log non-rate-limit errors
        if (!error?.message?.includes('rate limit')) {
          console.error('Error loading voting status:', error);
        }
      }
    }
  };

  const checkOwner = async () => {
    try {
      const owner = await retryWithBackoff(() => contract.owner());
      setIsOwner(owner.toLowerCase() === account.toLowerCase());
    } catch (error) {
      if (isRateLimitedError(error)) {
        // Silently retry
        setTimeout(() => {
          if (contract && account) checkOwner();
        }, 5000);
      } else {
        console.error('Error checking owner:', error);
      }
    }
  };

  const updateTimeRemaining = () => {
    const now = Math.floor(Date.now() / 1000);
    const remaining = votingEndTime - now;

    if (remaining <= 0) {
      setTimeRemaining('Voting has ended');
      return;
    }

    const days = Math.floor(remaining / 86400);
    const hours = Math.floor((remaining % 86400) / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;

    if (days > 0) {
      setTimeRemaining(`${days}d ${hours}h ${minutes}m`);
    } else if (hours > 0) {
      setTimeRemaining(`${hours}h ${minutes}m ${seconds}s`);
    } else {
      setTimeRemaining(`${minutes}m ${seconds}s`);
    }
  };

  const handleEndVoting = async () => {
    if (!isOwner) {
      setMessage('Only the contract owner can end voting');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      const tx = await contract.endVoting();
      const receipt = await tx.wait();
      
      // Check if transfer actually happened
      const winnerId = await contract.winnerId();
      const winnerPrizeAmount = await contract.winnerPrizeAmount();
      const winnerReceiver = await contract.winnerReceiver();
      const totalPool = await contract.totalPool();
      
      if (winnerId.toString() !== '0' && winnerPrizeAmount.toString() !== '0') {
        const prizeAmount = formatEther(winnerPrizeAmount);
        setMessage(`Voting ended! ${prizeAmount} MON transferred to winner (${formatAddress(winnerReceiver)}). Transaction: ${receipt.hash.slice(0, 10)}...`);
        console.log('Transfer details:', {
          winnerId: winnerId.toString(),
          prizeAmount: prizeAmount,
          receiver: winnerReceiver,
          totalPool: formatEther(totalPool),
          txHash: receipt.hash
        });
      } else {
        setMessage('Voting ended, but no winner or no funds to transfer.');
      }
      
      loadVotingStatus();
      // Notify parent to refresh causes and winner
      if (onVotingEnded) {
        setTimeout(() => {
          onVotingEnded();
        }, 1000);
      }
    } catch (error) {
      // Handle user rejection gracefully
      if (error?.code === 4001 || error?.message?.includes('user rejected') || error?.message?.includes('denied')) {
        setMessage('Transaction cancelled');
        return;
      }
      
      // Handle rate limiting
      if (isRateLimitedError(error)) {
        setMessage('Network is busy. Please try again in a moment.');
        return;
      }
      
      setMessage(error.message || 'Failed to end voting');
      if (!isRateLimitedError(error)) {
        console.error('End voting error:', error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStartNewVotingPeriod = async () => {
    if (!isOwner) {
      setMessage('Only the contract owner can start a new voting period');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      // Start new 7-day voting period (604800 seconds)
      const tx = await contract.startNewVotingPeriod(7 * 24 * 60 * 60);
      await tx.wait();
      setMessage('New voting period started! Users can now vote on causes.');
      loadVotingStatus();
    } catch (error) {
      if (error?.code === 4001 || error?.message?.includes('user rejected') || error?.message?.includes('denied')) {
        setMessage('Transaction cancelled');
        return;
      }
      if (isRateLimitedError(error)) {
        setMessage('Network is busy. Please try again in a moment.');
        return;
      }
      setMessage(error.message || 'Failed to start new voting period');
      if (!isRateLimitedError(error)) {
        console.error(error);
      }
    } finally {
      setLoading(false);
    }
  };

  // Owner can end voting at any time (for demo/testing purposes)
  const canEndVoting = isOwner && votingActive;

  return (
    <div className="card">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Clock size={24} color="#00ffff" />
        Voting Status
      </h2>
      
      <div style={{ marginBottom: '15px' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.2) 0%, rgba(138, 43, 226, 0.2) 100%)', 
          border: '1px solid rgba(0, 255, 255, 0.3)',
          color: 'white', 
          padding: '10px 15px', 
          borderRadius: '8px', 
          marginBottom: '10px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Current Round</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00ffff' }}>Round {currentRound}</div>
        </div>
        <div style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <strong>Status:</strong> {votingActive ? (
            <span style={{ color: '#00ff00', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00ff00', boxShadow: '0 0 10px #00ff00', display: 'inline-block' }}></span>
              Active
            </span>
          ) : (
            <span style={{ color: '#ff4444', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff4444', boxShadow: '0 0 10px #ff4444', display: 'inline-block' }}></span>
              Ended
            </span>
          )}
        </div>
        
        {votingActive && votingEndTime > 0 && (
          <>
            <div style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={16} color="#00ffff" />
              <strong>Auto-End Timer:</strong> <span style={{ color: '#00ffff' }}>{timeRemaining}</span>
            </div>
            <div style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.85rem', marginBottom: '5px', fontStyle: 'italic' }}>
              Voting will automatically end after 7 days, or owner can end it early
            </div>
          </>
        )}
        
        {!votingActive && votingEndTime > 0 && (
          <div style={{ color: 'rgba(255, 255, 255, 0.6)', marginBottom: '5px', fontSize: '0.9rem' }}>
            Voting ended {Math.floor(Date.now() / 1000) > votingEndTime ? 'by timer' : 'by owner'}
          </div>
        )}
        
        <div style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <strong>Total Pool:</strong> <span style={{ color: '#00ffff', fontWeight: 'bold' }}>{totalPool} MON</span>
        </div>
      </div>

      {isOwner && (
        <div>
          {canEndVoting && (
            <div>
              <button
                className="button button-secondary"
                onClick={handleEndVoting}
                disabled={loading}
              >
                {loading ? 'Ending Voting...' : 'End Voting Early & Pay Winner'}
              </button>
              {votingEndTime > 0 && Math.floor(Date.now() / 1000) < votingEndTime && (
                <div style={{ marginTop: '10px', padding: '10px', background: 'rgba(0, 255, 255, 0.1)', borderRadius: '8px', border: '1px solid rgba(0, 255, 255, 0.3)' }}>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.85rem', margin: 0 }}>
                    <strong>Testing Mode:</strong> As owner, you can end voting early for testing.
                    <br />
                    Otherwise, voting will automatically end in {timeRemaining}
                  </p>
                </div>
              )}
            </div>
          )}
          {!votingActive && (
            <div>
              <p style={{ color: '#00ff00', fontWeight: 'bold', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Trophy size={18} />
                Voting has ended. Winner has been paid.
              </p>
              <button
                className="button"
                onClick={handleStartNewVotingPeriod}
                disabled={loading}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                {loading ? 'Starting...' : (
                  <>
                    <Play size={18} />
                    Start New Voting Period
                  </>
                )}
              </button>
              <p style={{ color: '#666', fontSize: '0.85rem', marginTop: '10px' }}>
                Start a new 7-day voting period to allow voting on new causes
              </p>
            </div>
          )}
        </div>
      )}
      
      {!isOwner && !votingActive && (
        <p style={{ color: '#666', fontSize: '0.9rem', fontStyle: 'italic' }}>
          Voting has ended. Winner has been selected and paid.
        </p>
      )}

      {message && (
        <div className={message.includes('paid') || message.includes('ended') ? 'success' : 'error'}>
          {message}
        </div>
      )}
    </div>
  );
}

export default VotingStatus;

