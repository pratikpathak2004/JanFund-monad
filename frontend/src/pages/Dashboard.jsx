import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Home, Info, Menu, X, LayoutDashboard, TrendingUp } from 'lucide-react';
import ErrorBoundary from '../components/ErrorBoundary';
import CauseList from '../components/CauseList';
import CreateCause from '../components/CreateCause';
import DepositFunds from '../components/DepositFunds';
import WithdrawDeposit from '../components/WithdrawDeposit';
import VotingStatus from '../components/VotingStatus';
import WinnerDisplay from '../components/WinnerDisplay';
import NetworkCheck from '../components/NetworkCheck';
import Stats from '../components/Stats';
import Web3Connection from '../components/Web3Connection';
import { retryWithBackoff, isRateLimitedError } from '../utils/contract';
import './Dashboard.css';

function Dashboard() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [causes, setCauses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [error, setError] = useState(null);
  const [connecting, setConnecting] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    if (contract) {
      // Delay initial load to prevent rate limiting
      const timer = setTimeout(() => {
        loadCauses();
      }, 500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contract, refreshKey]);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const loadCauses = async () => {
    if (!contract) return;
    try {
      setLoading(true);
      setError(null);
      const allCauses = await retryWithBackoff(() => contract.getAllCauses());
      const winnerId = await retryWithBackoff(() => contract.winnerId());
      const votingActive = await retryWithBackoff(() => contract.votingActive());
      
      const formattedCauses = allCauses
        .filter(cause => {
          const causeId = cause.id.toString();
          const winnerIdStr = winnerId.toString();
          if (!votingActive && causeId === winnerIdStr) {
            return false;
          }
          return cause.isActive;
        })
        .map(cause => ({
          id: cause.id.toString(),
          creator: cause.creator,
          receiver: cause.receiver,
          title: cause.title,
          description: cause.description,
          category: cause.category,
          votes: cause.votes.toString(),
          isActive: cause.isActive,
          createdAt: cause.createdAt.toString()
        }));
      setCauses(formattedCauses);
    } catch (error) {
      if (isRateLimitedError(error)) {
        // Silently retry - rate limits are expected
        setTimeout(() => {
          if (contract) loadCauses();
        }, 5000);
      } else {
        console.error('Error loading causes:', error);
        setError('Failed to load causes. Please try refreshing.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (account, contractInstance) => {
    try {
      setConnecting(true);
      setError(null);
      
      if (!account || !contractInstance) {
        setError('Connection failed. Please try again.');
        setConnecting(false);
        return;
      }
      
      console.log('Dashboard: Setting account and contract', { account, contract: contractInstance });
      setAccount(account);
      setContract(contractInstance);
    } catch (err) {
      console.error('Connection error:', err);
      setError(err.message || 'Failed to connect. Please try again.');
    } finally {
      setConnecting(false);
    }
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>

      {/* Sticky Navbar */}
      <motion.nav 
        className={`dashboard-nav ${navScrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Link to="/" className="nav-logo">
          <Target className="logo-icon" size={32} />
          <span className="logo-text">JANFUND</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            <Home size={18} />
            <span>Home</span>
          </Link>
          <Link to="/about" className="nav-link">
            <Info size={18} />
            <span>About</span>
          </Link>
          <Web3Connection onConnect={handleConnect} account={account} />
        </div>
      </motion.nav>

      <main className="dashboard-main">
        {error && (
          <motion.div 
            className="error-banner"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <p>{error}</p>
            <button onClick={() => setError(null)}>×</button>
          </motion.div>
        )}

        {account && contract ? (
          <ErrorBoundary>
            <div className="dashboard-container">
              {/* Sidebar Navigation */}
              <motion.aside 
                className="dashboard-sidebar"
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="sidebar-header">
                  <LayoutDashboard size={24} />
                  <span>Dashboard</span>
                </div>
                <nav className="sidebar-nav">
                  <button 
                    className={`sidebar-item ${activeTab === 'overview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('overview')}
                  >
                    <TrendingUp size={20} />
                    <span>Overview</span>
                  </button>
                  <button 
                    className={`sidebar-item ${activeTab === 'causes' ? 'active' : ''}`}
                    onClick={() => setActiveTab('causes')}
                  >
                    <Target size={20} />
                    <span>Causes</span>
                  </button>
                  <button 
                    className={`sidebar-item ${activeTab === 'actions' ? 'active' : ''}`}
                    onClick={() => setActiveTab('actions')}
                  >
                    <Home size={20} />
                    <span>Actions</span>
                  </button>
                </nav>
              </motion.aside>

              {/* Main Content */}
              <div className="dashboard-content">
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className="tab-content"
                    >
                      <NetworkCheck account={account} />
                      <Stats contract={contract} />
                      <VotingStatus contract={contract} account={account} onVotingEnded={handleRefresh} />
                      <WinnerDisplay contract={contract} refreshKey={refreshKey} />
                    </motion.div>
                  )}

                  {activeTab === 'causes' && (
                    <motion.div
                      key="causes"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className="tab-content"
                    >
                      <CauseList 
                        causes={causes} 
                        contract={contract} 
                        account={account} 
                        loading={loading}
                        onVote={handleRefresh}
                      />
                    </motion.div>
                  )}

                  {activeTab === 'actions' && (
                    <motion.div
                      key="actions"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className="tab-content"
                    >
                      <div className="action-section">
                        <DepositFunds contract={contract} account={account} onSuccess={handleRefresh} />
                        <CreateCause contract={contract} account={account} onSuccess={handleRefresh} />
                      </div>
                      <WithdrawDeposit contract={contract} account={account} onSuccess={handleRefresh} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </ErrorBoundary>
        ) : (
          <motion.div
            className="connect-prompt"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="prompt-content">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="prompt-icon"
              >
                <Target size={64} />
              </motion.div>
              <h2>Connect Your Wallet</h2>
              <p>Please connect your MetaMask wallet to get started with JanFund</p>
              <p className="prompt-hint">Make sure you're on Monad Testnet</p>
              {connecting && (
                <motion.div 
                  style={{ marginTop: '20px', color: '#00ffff' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  Connecting...
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
