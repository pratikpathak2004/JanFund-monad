import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, ArrowRight, Shield, Zap, Users, RefreshCw, DollarSign, Code, Database, Globe } from 'lucide-react';
import './About.css';

function About() {
  return (
    <div className="about-page dark-theme">
      <div className="about-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="grid-pattern"></div>
      </div>

      <nav className="about-nav">
        <Link to="/" className="nav-logo">
          <Target className="logo-icon" size={28} />
          <span className="logo-text">JanFund</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/app" className="nav-link nav-cta">
            Launch App
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <div className="about-content">
        <motion.section
          className="about-hero"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>About JanFund</h1>
          <p className="hero-description">
            JanFund is a decentralized voting platform built on the Monad blockchain,
            designed to empower communities to democratically fund causes that matter.
          </p>
        </motion.section>

        <motion.section
          className="about-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Our Mission</h2>
          <p>
            We believe in the power of collective decision-making. JanFund enables
            communities to come together, vote on causes, and transparently distribute
            funds to the winners. Every vote counts, and every transaction is verifiable
            on the blockchain.
          </p>
        </motion.section>

        <motion.section
          className="about-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Key Features</h2>
          <div className="features-list">
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <Shield size={24} />
              </div>
              <h3>Decentralized & Trustless</h3>
              <p>Built on Monad blockchain. No central authority, no intermediaries.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <Users size={24} />
              </div>
              <h3>Democratic Voting</h3>
              <p>One vote per user per round ensures fair representation.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <RefreshCw size={24} />
              </div>
              <h3>Multi-Round System</h3>
              <p>Vote in every round. Causes persist across voting periods.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <DollarSign size={24} />
              </div>
              <h3>Transparent Funding</h3>
              <p>All transactions are on-chain and publicly verifiable.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <Zap size={24} />
              </div>
              <h3>Fast & Efficient</h3>
              <p>Leverage Monad's high-performance blockchain.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <Shield size={24} />
              </div>
              <h3>Secure Smart Contracts</h3>
              <p>Audited logic ensures funds are distributed correctly.</p>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="about-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>How It Works</h2>
          <div className="workflow">
            <div className="workflow-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Deposit</h3>
                <p>Users deposit MON tokens (minimum 0.001 MON) to participate in voting.</p>
              </div>
            </div>
            <div className="workflow-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Create Causes</h3>
                <p>Anyone can create a cause with title, description, category, and receiver address.</p>
              </div>
            </div>
            <div className="workflow-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Vote</h3>
                <p>Users vote for causes they support. One vote per user per round.</p>
              </div>
            </div>
            <div className="workflow-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Winner Selection</h3>
                <p>After voting ends, the cause with most votes receives the entire pool.</p>
              </div>
            </div>
            <div className="workflow-step">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>New Round</h3>
                <p>Owner starts a new voting period. Non-winners persist, users can vote again.</p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="about-section tech"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Technology Stack</h2>
          <div className="tech-grid">
            <div className="tech-card">
              <Globe size={32} />
              <h3>Monad Blockchain</h3>
              <p>High-performance EVM-compatible blockchain</p>
            </div>
            <div className="tech-card">
              <Code size={32} />
              <h3>Solidity</h3>
              <p>Smart contracts for voting and fund distribution</p>
            </div>
            <div className="tech-card">
              <Database size={32} />
              <h3>Foundry</h3>
              <p>Development, testing, and deployment framework</p>
            </div>
            <div className="tech-card">
              <Zap size={32} />
              <h3>React + Vite</h3>
              <p>Modern frontend with fast build times</p>
            </div>
            <div className="tech-card">
              <Code size={32} />
              <h3>Ethers.js</h3>
              <p>Blockchain interaction library</p>
            </div>
            <div className="tech-card">
              <Zap size={32} />
              <h3>Framer Motion</h3>
              <p>Beautiful animations and transitions</p>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="about-cta"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Get Started?</h2>
          <p>Join JanFund and help communities fund causes that matter</p>
          <Link to="/app" className="cta-button primary large">
            Launch App
            <ArrowRight size={20} />
          </Link>
        </motion.section>
      </div>

      <footer className="about-footer">
        <p>Built for Monad Blitz Hackathon</p>
        <p className="footer-links">
          <Link to="/">Home</Link>
          <span>•</span>
          <a href="https://monad.xyz" target="_blank" rel="noopener noreferrer">Monad</a>
        </p>
      </footer>
    </div>
  );
}

export default About;
