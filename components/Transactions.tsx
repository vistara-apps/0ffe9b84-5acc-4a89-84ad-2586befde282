'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Download, Loader2 } from 'lucide-react';
import { TransactionItem } from './TransactionItem';
import { TransactionHistory } from '../lib/types';
import { generateMockAddress } from '../lib/utils';
import { whaleTracker } from '../lib/api';

export function Transactions() {
  const [transactions, setTransactions] = useState<TransactionHistory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'inbound' | 'outbound'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      // Load watched addresses from localStorage
      const savedAddresses = localStorage.getItem('watchedAddresses');
      if (savedAddresses) {
        const addresses = JSON.parse(savedAddresses);

        // Load transactions for each watched address
        const allTransactions: TransactionHistory[] = [];
        for (const address of addresses) {
          try {
            const addressTransactions = await whaleTracker.getTransactionHistory(address.userEthAddress, 20);
            allTransactions.push(...addressTransactions);
          } catch (error) {
            console.error(`Failed to load transactions for ${address.userEthAddress}:`, error);
          }
        }

        // Sort by timestamp (most recent first)
        allTransactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
        setTransactions(allTransactions);
      }
    } catch (error) {
      console.error('Failed to load transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tx.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tx.token.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterType === 'all' || tx.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const handleExport = () => {
    const csvContent = [
      ['Date', 'Type', 'Token', 'Amount', 'From', 'To', 'Value (USD)'],
      ...filteredTransactions.map(tx => [
        tx.timestamp.toISOString(),
        tx.type,
        tx.token,
        tx.amount,
        tx.from,
        tx.to,
        tx.valueInFiat?.toString() || '0'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Transactions</h1>
          <p className="text-text-muted">View and export your transaction history</p>
        </div>
        
        <button
          onClick={handleExport}
          className="btn-primary flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-muted" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="input"
          >
            <option value="all">All Transactions</option>
            <option value="inbound">Received</option>
            <option value="outbound">Sent</option>
          </select>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-text-muted">Loading transactions...</p>
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-muted">No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map((transaction) => (
            <TransactionItem
              key={transaction.transactionId}
              transaction={transaction}
            />
          ))
        )}
      </div>
    </div>
  );
}
