
import React, { useState } from 'react';
import type { Donation } from '../types';

interface DonationFormProps {
  onSubmit: (donation: Donation) => void;
}

const DonationForm: React.FC<DonationFormProps> = ({ onSubmit }) => {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'Cash' | 'Food'>('Cash');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount.trim()) {
      onSubmit({ amount, type });
    }
  };

  return (
    <div className="p-4 bg-green-50 border border-green-200 rounded-lg shadow-sm ml-14 max-w-sm">
      <h3 className="text-lg font-semibold text-green-800 mb-3">Make a Donation</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Donation Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'Cash' | 'Food')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          >
            <option>Cash</option>
            <option>Food</option>
          </select>
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            {type === 'Cash' ? 'Amount ($)' : 'Food Item(s) / Quantity'}
          </label>
          <input
            id="amount"
            type={type === 'Cash' ? 'number' : 'text'}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={type === 'Cash' ? 'e.g., 50' : 'e.g., 10kg Rice'}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 px-4 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
        >
          Donate Now
        </button>
      </form>
    </div>
  );
};

export default DonationForm;
