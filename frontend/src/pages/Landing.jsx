import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Zap, Users, RefreshCw, DollarSign, Shield, ArrowRight, Vote, TrendingUp, Lock, Globe } from 'lucide-react';
import './Landing.css';

function Landing() {
  return (
    <div className="landing dark-theme">
      {/* Animated Background */}
      <div className="landing-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="grid-pattern"></div>
      </div>

      {/* Navigation */}
      <nav className="landing-nav">
        <motion.div 
          className="nav-logo"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Target className="logo-icon" size={36} />
          <span className="logo-text">JANFUND</span>
        </motion.div>
        <motion.div 
          className="nav-links"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/app" className="nav-link nav-cta">
            Launch App
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Zap size={14} />
            <span>Powered by Monad Blockchain</span>
          </motion.div>
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Democratize
            <span className="gradient-text"> Funding</span>
            <br />
            Through Community
            <br />
            <span className="gradient-text">Voting</span>
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            JanFund revolutionizes how communities fund causes. Create, vote, and fund initiatives 
            that matter—all powered by blockchain technology. Every vote counts, every transaction 
            is transparent, and every cause gets a fair chance.
          </motion.p>
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Link to="/app" className="cta-button primary">
              Start Funding Causes
              <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="cta-button secondary">
              How It Works
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating Cards Preview - Redesigned */}
        <motion.div
          className="hero-preview"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.div
            className="preview-card card-1"
            initial={{ x: -100, opacity: 0 }}
            animate={{ 
              x: 0, 
              opacity: 1,
              y: [0, -15, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{
              x: { duration: 0.8, delay: 1.2 },
              opacity: { duration: 0.8, delay: 1.2 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
          >
            <div className="card-icon">
              <Target size={36} />
            </div>
            <h3>Create Causes</h3>
            <div className="card-glow card-glow-1"></div>
          </motion.div>
          
          <motion.div
            className="preview-card card-2"
            initial={{ x: 100, opacity: 0 }}
            animate={{ 
              x: 0, 
              opacity: 1,
              y: [0, -20, 0],
              rotate: [0, -2, 2, 0]
            }}
            transition={{
              x: { duration: 0.8, delay: 1.4 },
              opacity: { duration: 0.8, delay: 1.4 },
              y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
              rotate: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
            }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
          >
            <div className="card-icon">
              <Vote size={36} />
            </div>
            <h3>Vote Democratically</h3>
            <div className="card-glow card-glow-2"></div>
          </motion.div>
          
          <motion.div
            className="preview-card card-3"
            initial={{ y: 100, opacity: 0 }}
            animate={{ 
              opacity: 1,
              y: [0, -18, 0],
              rotate: [0, 1.5, -1.5, 0]
            }}
            transition={{
              opacity: { duration: 0.8, delay: 1.6 },
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 },
              rotate: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }
            }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
          >
            <div className="card-icon">
              <DollarSign size={36} />
            </div>
            <h3>Win & Fund</h3>
            <div className="card-glow card-glow-3"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="features">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Why Choose JanFund?
        </motion.h2>
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Built for communities who want transparent, democratic, and efficient funding solutions
        </motion.p>
        <div className="features-grid">
          {[
            {
              icon: Shield,
              title: 'Fully Decentralized',
              description: 'No central authority controls funds. Smart contracts execute automatically, ensuring trustless and transparent operations on Monad blockchain.'
            },
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Leverage Monad\'s high-performance infrastructure. Transactions are fast, fees are low, and the experience is seamless.'
            },
            {
              icon: Users,
              title: 'One Vote, One Voice',
              description: 'Every participant gets exactly one vote per round. No matter how much you deposit, your voice carries equal weight—true democracy in action.'
            },
            {
              icon: RefreshCw,
              title: 'Continuous Rounds',
              description: 'Vote in every round. Causes persist across voting periods, giving every initiative multiple chances to win community support.'
            },
            {
              icon: Lock,
              title: 'Transparent & Verifiable',
              description: 'Every transaction, vote, and fund distribution is recorded on-chain. Anyone can verify the process—complete transparency guaranteed.'
            },
            {
              icon: Globe,
              title: 'Global Impact',
              description: 'Support causes worldwide. From local community projects to global initiatives, JanFund enables borderless funding for any worthy cause.'
            }
          ].map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8, rotateY: 5 }}
              >
                <motion.div 
                  className="feature-icon"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <IconComponent size={40} />
                </motion.div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          How It Works
        </motion.h2>
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Get started in four simple steps
        </motion.p>
        <div className="steps">
          {[
            { 
              step: '1', 
              title: 'Connect & Deposit', 
              desc: 'Connect your MetaMask wallet and deposit MON tokens (minimum 0.001 MON) to participate in the voting process.',
              icon: DollarSign
            },
            { 
              step: '2', 
              title: 'Create or Browse', 
              desc: 'Submit your cause with details and receiver address, or browse existing causes submitted by the community.',
              icon: Target
            },
            { 
              step: '3', 
              title: 'Cast Your Vote', 
              desc: 'Vote for the cause you believe deserves funding. One vote per user per round—fair and democratic.',
              icon: Vote
            },
            { 
              step: '4', 
              title: 'Winner Gets Funded', 
              desc: 'After voting ends, the cause with the most votes automatically receives the entire donation pool instantly.',
              icon: TrendingUp
            }
          ].map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                className="step-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="step-number">
                  {item.step}
                </div>
                <div className="step-icon">
                  <IconComponent size={32} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Ready to Make an Impact?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Join thousands of community members funding causes that matter. Every vote counts, 
            every contribution makes a difference. Start your journey with JanFund today.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/app" className="cta-button primary large">
              Launch App Now
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>Built for Monad Blitz Hackathon • Empowering Communities Through Blockchain</p>
        <p className="footer-links">
          <Link to="/about">About</Link>
          <span>•</span>
          <a href="https://monad.xyz" target="_blank" rel="noopener noreferrer">Monad</a>
        </p>
      </footer>
    </div>
  );
}

export default Landing;
