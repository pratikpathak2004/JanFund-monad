import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Suppress MetaMask rate limit console errors
const originalError = console.error;
console.error = (...args) => {
  const message = args[0]?.toString() || '';
  const isRateLimit = 
    message.includes('rate limit') ||
    message.includes('rate limited') ||
    message.includes('code: -32005') ||
    (args[0]?.code === -32005);
  
  if (!isRateLimit) {
    originalError.apply(console, args);
  }
};

// Suppress MetaMask RPC errors in console
window.addEventListener('error', (event) => {
  if (event.message?.includes('rate limit') || 
      event.message?.includes('rate limited') ||
      event.error?.code === -32005) {
    event.preventDefault();
    return false;
  }
}, true);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
