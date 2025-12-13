import { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import { formatEther, formatAddress, retryWithBackoff, isRateLimitedError } from '../utils/contract';

function WinnerDisplay({ contract, refreshKey }) {
  const [winner, setWinner] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (contract) {
      // Delay to prevent rate limiting
      const timer = setTimeout(() => loadWinner(), 600);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract, refreshKey]);

  const loadWinner = async () => {
    try {
      setLoading(true);
      const winnerId = await retryWithBackoff(() => contract.winnerId());
      const winnerReceiver = await retryWithBackoff(() => contract.winnerReceiver());
      const winnerPrizeAmount = await retryWithBackoff(() => contract.winnerPrizeAmount());
      const votingActive = await retryWithBackoff(() => contract.votingActive());

      // Only show winner if voting has ended and there's a winner
      if (!votingActive && winnerId.toString() !== '0' && winnerReceiver !== '0x0000000000000000000000000000000000000000') {
        try {
          const winnerCause = await retryWithBackoff(() => contract.getCause(winnerId));
          setWinner({
            id: winnerId.toString(),
            title: winnerCause.title,
            description: winnerCause.description,
            category: winnerCause.category,
            votes: winnerCause.votes.toString(),
            receiver: winnerReceiver,
            prizeAmount: formatEther(winnerPrizeAmount)
          });
        } catch (error) {
          // If cause doesn't exist or other error, still show winner info from contract
          setWinner({
            id: winnerId.toString(),
            title: 'Winner Cause',
            description: 'This cause won the voting period',
            category: 'Winner',
            votes: '0',
            receiver: winnerReceiver,
            prizeAmount: formatEther(winnerPrizeAmount)
          });
        }
      } else {
        setWinner(null);
      }
    } catch (error) {
      if (isRateLimitedError(error)) {
        // Silently retry - rate limits are expected
        setTimeout(() => {
          if (contract) loadWinner();
        }, 5000);
      } else {
        console.error('Error loading winner:', error);
        setWinner(null);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return null;
  }

  if (!winner) {
    return null;
  }

  return (
    <div className="card" style={{ 
      background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.2) 0%, rgba(138, 43, 226, 0.2) 100%)',
      color: 'white',
      border: '2px solid rgba(255, 215, 0, 0.5)',
      boxShadow: '0 10px 40px rgba(255, 215, 0, 0.3)'
    }}>
      <h2 style={{ color: '#ffd700', marginBottom: '15px', fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Trophy size={32} color="#ffd700" />
        Winner Announced!
      </h2>
      
        <div style={{ background: 'rgba(10, 10, 15, 0.6)', border: '1px solid rgba(255, 215, 0, 0.3)', padding: '20px', borderRadius: '10px', marginBottom: '15px' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#ffd700' }}>
            {winner.title}
          </h3>
          <span style={{ 
            background: 'rgba(0, 255, 255, 0.2)', 
            border: '1px solid rgba(0, 255, 255, 0.3)',
            padding: '5px 15px', 
            borderRadius: '20px', 
            fontSize: '0.9rem',
            display: 'inline-block',
            marginBottom: '10px',
            color: '#00ffff'
          }}>
            {winner.category}
          </span>
          <p style={{ marginTop: '10px', opacity: 0.8, color: 'rgba(255, 255, 255, 0.8)' }}>
            {winner.description}
          </p>
        </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '15px',
        marginTop: '15px'
      }}>
        <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '15px', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Votes Received</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffd700' }}>
            {winner.votes}
          </div>
        </div>
        <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '15px', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Prize Amount</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffd700' }}>
            {winner.prizeAmount} MON
          </div>
        </div>
        <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '15px', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Receiver Address</div>
          <div style={{ fontSize: '1rem', fontWeight: 'bold', wordBreak: 'break-all', cursor: 'pointer' }} 
               onClick={() => navigator.clipboard.writeText(winner.receiver)}
               title="Click to copy full address">
            {formatAddress(winner.receiver)}
          </div>
          <small style={{ color: '#ffd700', marginTop: '5px', display: 'block' }}>
            Click to copy full address
          </small>
        </div>
      </div>

      <div style={{ 
        marginTop: '15px', 
        padding: '15px', 
        background: 'rgba(255, 215, 0, 0.2)', 
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, fontSize: '0.9rem', marginBottom: '10px' }}>
          ✅ Funds have been transferred to the winner's receiver address
        </p>
        <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.9 }}>
          <strong>Full Receiver Address:</strong><br />
          <code style={{ background: 'rgba(0,0,0,0.2)', padding: '5px 10px', borderRadius: '4px', display: 'inline-block', marginTop: '5px' }}>
            {winner.receiver}
          </code>
        </p>
        <p style={{ margin: '10px 0 0 0', fontSize: '0.8rem', opacity: 0.8 }}>
          💡 Make sure you're viewing this address in MetaMask on Monad Testnet to see the funds
        </p>
      </div>
    </div>
  );
}

export default WinnerDisplay;

