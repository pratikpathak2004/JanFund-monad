import React from 'react';
import { AlertCircle } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0a0a0f',
          color: '#ffffff',
          padding: '40px'
        }}>
          <div style={{
            background: 'rgba(10, 10, 15, 0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 0, 0, 0.3)',
            borderRadius: '20px',
            padding: '40px',
            maxWidth: '600px',
            textAlign: 'center'
          }}>
            <AlertCircle size={48} color="#ff4444" style={{ marginBottom: '20px' }} />
            <h2 style={{ 
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '2rem',
              marginBottom: '20px',
              color: '#ff4444'
            }}>
              Something went wrong
            </h2>
            <p style={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              marginBottom: '20px',
              lineHeight: '1.6'
            }}>
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.reload();
              }}
              style={{
                background: 'linear-gradient(135deg, #00ffff 0%, #8a2be2 100%)',
                border: 'none',
                color: '#0a0a0f',
                padding: '12px 30px',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

