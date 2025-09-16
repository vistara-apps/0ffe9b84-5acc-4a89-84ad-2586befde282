'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { TransactionItem } from './TransactionItem';
import { TransactionHistory } from '../lib/types';
import { generateMockAddress } from '../lib/utils';

export function Transactions() {
  const [transactions, setTransactions] = useState<TransactionHistory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'inbound' | 'outbound'>('all');

  useEffect(() => {
    // Mock transaction data
    const mockTransactions: TransactionHistory[] = [
      {
        transactionId: '1',
        userEthAddress: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C89',
        from: generateMockAddress(),
        to: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C89',
        token: 'FLR',
        amount: '5000000000000000000000',
        valueInFiat: 125,
        timestamp: new Date(Date.now() - 3600000),
        network: 'flare',
        type: 'inbound',
      },
      {
        transactionId: '2',
        userEthAddress: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C89',
        from: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C89',
        to: generateMockAddress(),
        token: 'FLR',
        amount: '2000000000000000000000',
        valueInFiat: 50,
        timestamp: new Date(Date.now() - 7200000),
        network: 'flare',
        type: 'outbound',
      },
      {
        transactionId: '3',
        userEthAddress: '0x8ba1f109551bD432803012645Hac136c22C501e',
        from: generateMockAddress(),
        to: '0x8ba1f109551bD432803012645Hac136c22C501e',
        token: 'USDC',
        amount: '1000000000',
        valueInFiat: 1000,
        timestamp: new Date(Date.now() - 10800000),
        network: 'flare',
        type: 'inbound',
      },
    ];
    setTransactions(mockTransactions);
  }, []);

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
        {filteredTransactions.length === 0 ? (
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
