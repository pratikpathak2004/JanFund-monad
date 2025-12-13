import { useState, useEffect } from 'react';
import { BarChart3 } from 'lucide-react';
import { formatEther, retryWithBackoff, isRateLimitedError } from '../utils/contract';

function Stats({ contract }) {
  const [stats, setStats] = useState({
    totalCauses: 0,
    totalVotes: 0,
    totalPool: '0',
    activeCauses: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (contract) {
      // Delay initial load to prevent rate limiting
      const timer = setTimeout(() => {
        loadStats();
      }, 1000);
      const interval = setInterval(() => {
        loadStats();
      }, 60000); // Refresh every 60 seconds to reduce rate limiting
      return () => {
        clearTimeout(timer);
        clearInterval(interval);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract]);

  const loadStats = async () => {
    try {
      const allCauses = await retryWithBackoff(() => contract.getAllCauses());
      const totalPool = await retryWithBackoff(() => contract.totalPool());
      
      let totalVotes = 0;
      let activeCauses = 0;
      
      allCauses.forEach(cause => {
        totalVotes += Number(cause.votes);
        if (cause.isActive) {
          activeCauses++;
        }
      });

      setStats({
        totalCauses: allCauses.length,
        totalVotes,
        totalPool: formatEther(totalPool),
        activeCauses
      });
    } catch (error) {
      if (isRateLimitedError(error)) {
        // Silently retry - rate limits are expected
        setTimeout(() => {
          if (contract) loadStats();
        }, 5000);
      } else {
        console.error('Error loading stats:', error);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return null;
  }

  return (
    <div className="card">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <BarChart3 size={24} color="#00ffff" />
        Statistics
      </h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
        gap: '15px',
        marginTop: '15px'
      }}>
        <div style={{ textAlign: 'center', padding: '15px', background: 'rgba(0, 255, 255, 0.1)', border: '1px solid rgba(0, 255, 255, 0.2)', borderRadius: '8px' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#00ffff' }}>
            {stats.totalCauses}
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>Total Causes</div>
        </div>
        <div style={{ textAlign: 'center', padding: '15px', background: 'rgba(138, 43, 226, 0.1)', border: '1px solid rgba(138, 43, 226, 0.2)', borderRadius: '8px' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8a2be2' }}>
            {stats.activeCauses}
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>Active Causes</div>
        </div>
        <div style={{ textAlign: 'center', padding: '15px', background: 'rgba(255, 20, 147, 0.1)', border: '1px solid rgba(255, 20, 147, 0.2)', borderRadius: '8px' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff1493' }}>
            {stats.totalVotes}
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>Total Votes</div>
        </div>
        <div style={{ textAlign: 'center', padding: '15px', background: 'rgba(0, 255, 255, 0.1)', border: '1px solid rgba(0, 255, 255, 0.2)', borderRadius: '8px' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#00ffff' }}>
            {stats.totalPool}
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>Total Pool (MON)</div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
