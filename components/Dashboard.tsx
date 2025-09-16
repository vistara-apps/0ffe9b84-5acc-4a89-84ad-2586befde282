'use client';

import { useState, useEffect } from 'react';
import { Search, Plus, TrendingUp, Users, DollarSign } from 'lucide-react';
import { AddressCard } from './AddressCard';
import { BalanceDisplay } from './BalanceDisplay';
import { WatchlistInput } from './WatchlistInput';
import { AlertsList } from './AlertsList';
import { formatCurrency } from '../lib/utils';
import { WatchedAddress, PortfolioSummary } from '../lib/types';

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [watchedAddresses, setWatchedAddresses] = useState<WatchedAddress[]>([]);
  const [portfolioSummary, setPortfolioSummary] = useState<PortfolioSummary>({
    totalValue: 176000,
    totalAddresses: 4,
    topToken: { symbol: 'FLR', value: 57000 },
    change24h: 2.5,
  });

  // Mock data for demonstration
  useEffect(() => {
    const mockAddresses: WatchedAddress[] = [
      {
        addressId: '1',
        userEthAddress: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C89',
        label: 'Raven Wallana Collection',
        network: 'flare',
        balance: [
          { token: 'FLR', symbol: 'FLR', amount: '2280000000000000000000000', decimals: 18, valueInFiat: 57000 }
        ],
        isWhale: true,
      },
      {
        addressId: '2',
        userEthAddress: '0x8ba1f109551bD432803012645Hac136c22C501e',
        label: 'Jucen Wallet Address',
        network: 'flare',
        balance: [
          { token: 'FLR', symbol: 'FLR', amount: '1380000000000000000000000', decimals: 18, valueInFiat: 34500 }
        ],
      },
      {
        addressId: '3',
        userEthAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
        label: 'Maic Mik Waves',
        network: 'flare',
        balance: [
          { token: 'FLR', symbol: 'FLR', amount: '462000000000000000000000', decimals: 18, valueInFiat: 11550 }
        ],
      },
      {
        addressId: '4',
        userEthAddress: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
        label: 'Kry Neix',
        network: 'flare',
        balance: [
          { token: 'FLR', symbol: 'FLR', amount: '1824000000000000000000000', decimals: 18, valueInFiat: 45600 }
        ],
      },
    ];
    setWatchedAddresses(mockAddresses);
  }, []);

  const handleAddAddress = (address: string, label: string) => {
    const newAddress: WatchedAddress = {
      addressId: Date.now().toString(),
      userEthAddress: address,
      label: label || 'Unnamed Address',
      network: 'flare',
      balance: [
        { token: 'FLR', symbol: 'FLR', amount: '0', decimals: 18, valueInFiat: 0 }
      ],
    };
    setWatchedAddresses(prev => [...prev, newAddress]);
    setShowAddAddress(false);
  };

  const filteredAddresses = watchedAddresses.filter(addr =>
    addr.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    addr.userEthAddress.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Whale Watch</h1>
          <p className="text-text-muted">Wallet addresses</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-text-muted">Total Value</p>
            <p className="text-2xl font-semibold text-foreground">176</p>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="No wallet address"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10 w-80"
            />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">All</p>
              <p className="text-xl font-semibold text-foreground">€5.00</p>
            </div>
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">Fl</p>
              <p className="text-xl font-semibold text-foreground">25.00</p>
            </div>
            <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-accent" />
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">Fl</p>
              <p className="text-xl font-semibold text-foreground">51.00</p>
            </div>
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-primary" />
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted">O</p>
              <p className="text-xl font-semibold text-foreground">€5.65</p>
            </div>
            <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-accent" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Search and Addresses */}
        <div className="space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2">
            <button className="btn-primary px-4 py-2 text-sm">
              User
            </button>
            <button className="btn-secondary px-4 py-2 text-sm">
              Alerts
            </button>
          </div>

          {/* Alerts Section */}
          <div className="card p-4">
            <h3 className="font-medium text-foreground mb-4">Alerts</h3>
            <AlertsList />
          </div>
        </div>

        {/* Right Column - Dashboard */}
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">Dashboard</h2>
              <button
                onClick={() => setShowAddAddress(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Address
              </button>
            </div>

            <div className="space-y-4">
              {filteredAddresses.map((address) => (
                <AddressCard key={address.addressId} address={address} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Address Modal */}
      {showAddAddress && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface p-6 rounded-lg shadow-modal w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Add Wallet Address
            </h3>
            <WatchlistInput
              onAdd={handleAddAddress}
              onCancel={() => setShowAddAddress(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
