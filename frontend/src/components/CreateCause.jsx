import { useState } from 'react';
import { Plus } from 'lucide-react';
import { isRateLimitedError } from '../utils/contract';

function CreateCause({ contract, account, onSuccess }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Medical');
  const [receiver, setReceiver] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const categories = ['Medical', 'Education', 'NGO', 'Emergency', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !receiver) {
      setMessage('Please fill in all fields');
      return;
    }

    // Validate string lengths
    if (title.length > 100) {
      setMessage('Title must be 100 characters or less');
      return;
    }
    if (description.length > 500) {
      setMessage('Description must be 500 characters or less');
      return;
    }
    if (category.length > 50) {
      setMessage('Category must be 50 characters or less');
      return;
    }

    // Basic address validation
    if (!receiver.startsWith('0x') || receiver.length !== 42) {
      setMessage('Please enter a valid receiver address');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      const tx = await contract.createCause(title, description, category, receiver);
      const receipt = await tx.wait();
      const txHash = receipt.hash;
      setMessage(`Cause created successfully! Transaction: ${txHash.slice(0, 10)}...`);
      setTitle('');
      setDescription('');
      setCategory('Medical');
      setReceiver('');
      if (onSuccess) onSuccess();
    } catch (error) {
      if (error?.code === 4001 || error?.message?.includes('user rejected') || error?.message?.includes('denied')) {
        setMessage('Transaction cancelled');
      } else if (isRateLimitedError(error)) {
        setMessage('Network is busy. Please try again in a moment.');
      } else {
        setMessage(error.message || 'Failed to create cause');
        if (!isRateLimitedError(error)) {
          console.error(error);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Plus size={24} color="#00ffff" />
        Create Cause
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Title (max 100 characters)</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Cancer Treatment Fund"
            maxLength={100}
            required
          />
          <small style={{ color: '#666', marginTop: '5px', display: 'block' }}>
            {title.length}/100 characters
          </small>
        </div>
        <div className="input-group">
          <label>Description (max 500 characters)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the cause and why it needs funding..."
            maxLength={500}
            required
          />
          <small style={{ color: '#666', marginTop: '5px', display: 'block' }}>
            {description.length}/500 characters
          </small>
        </div>
        <div className="input-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '1rem'
            }}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="input-group">
          <label>Receiver Address</label>
          <input
            type="text"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            placeholder="0x..."
            required
          />
          <small style={{ color: '#666', marginTop: '5px', display: 'block' }}>
            Address that will receive funds if this cause wins
          </small>
        </div>
        <button 
          type="submit" 
          className="button"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Cause'}
        </button>
      </form>
      {message && (
        <div className={message.includes('success') ? 'success' : 'error'}>
          {message}
        </div>
      )}
    </div>
  );
}

export default CreateCause;

