'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { isValidAddress } from '../lib/utils';

interface WatchlistInputProps {
  onAdd: (address: string, label: string) => void;
  onCancel: () => void;
  variant?: 'default';
}

export function WatchlistInput({ onAdd, onCancel, variant = 'default' }: WatchlistInputProps) {
  const [address, setAddress] = useState('');
  const [label, setLabel] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address.trim()) {
      setError('Address is required');
      return;
    }
    
    if (!isValidAddress(address)) {
      setError('Invalid Ethereum address format');
      return;
    }
    
    onAdd(address.trim(), label.trim());
    setAddress('');
    setLabel('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="address" className="block text-sm font-medium text-foreground mb-2">
          Wallet Address
        </label>
        <input
          id="address"
          type="text"
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            setError('');
          }}
          placeholder="0x..."
          className="input w-full"
        />
      </div>

      <div>
        <label htmlFor="label" className="block text-sm font-medium text-foreground mb-2">
          Label (Optional)
        </label>
        <input
          id="label"
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="My Wallet"
          className="input w-full"
        />
      </div>

      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          className="btn-primary flex items-center gap-2 flex-1"
        >
          <Plus className="w-4 h-4" />
          Add Address
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary flex items-center gap-2"
        >
          <X className="w-4 h-4" />
          Cancel
        </button>
      </div>
    </form>
  );
}
