'use client';

import { useState, useEffect } from 'react';
import { Search, Plus, TrendingUp, Users, DollarSign, Loader2 } from 'lucide-react';
import { AddressCard } from './AddressCard';
import { BalanceDisplay } from './BalanceDisplay';
import { WatchlistInput } from './WatchlistInput';
import { AlertsList } from './AlertsList';
import { formatCurrency } from '../lib/utils';
import { WatchedAddress, PortfolioSummary } from '../lib/types';
import { whaleTracker } from '../lib/api';

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [watchedAddresses, setWatchedAddresses] = useState<WatchedAddress[]>([]);
  const [portfolioSummary, setPortfolioSummary] = useState<PortfolioSummary>({
    totalValue: 0,
    totalAddresses: 0,
    topToken: { symbol: 'FLR', value: 0 },
    change24h: 0,
  });
  const [loading, setLoading] = useState(true);
  const [loadingBalances, setLoadingBalances] = useState<Record<string, boolean>>({});

  // Load watched addresses from localStorage
  useEffect(() => {
    const savedAddresses = localStorage.getItem('watchedAddresses');
    if (savedAddresses) {
      const addresses = JSON.parse(savedAddresses);
      setWatchedAddresses(addresses);
      loadBalancesForAddresses(addresses);
    } else {
      setLoading(false);
    }
  }, []);

  const loadBalancesForAddresses = async (addresses: WatchedAddress[]) => {
    setLoading(true);
    const updatedAddresses = await Promise.all(
      addresses.map(async (address) => {
        setLoadingBalances(prev => ({ ...prev, [address.addressId]: true }));
        try {
          const balances = await whaleTracker.getWalletBalance(address.userEthAddress);
          const isWhale = await whaleTracker.checkAddressIsWhale(address.userEthAddress);
          setLoadingBalances(prev => ({ ...prev, [address.addressId]: false }));
          return { ...address, balance: balances, isWhale };
        } catch (error) {
          console.error(`Failed to load balance for ${address.userEthAddress}:`, error);
          setLoadingBalances(prev => ({ ...prev, [address.addressId]: false }));
          return address;
        }
      })
    );
    setWatchedAddresses(updatedAddresses);
    updatePortfolioSummary(updatedAddresses);
    setLoading(false);
  };

  const updatePortfolioSummary = (addresses: WatchedAddress[]) => {
    const totalValue = addresses.reduce((sum, addr) => {
      return sum + (addr.balance?.reduce((balanceSum, token) => balanceSum + (token.valueInFiat || 0), 0) || 0);
    }, 0);

    const topToken = addresses
      .flatMap(addr => addr.balance || [])
      .reduce((max, token) => (token.valueInFiat || 0) > (max.value || 0) ? { symbol: token.symbol, value: token.valueInFiat || 0 } : max, { symbol: 'FLR', value: 0 });

    setPortfolioSummary({
      totalValue,
      totalAddresses: addresses.length,
      topToken,
      change24h: 2.5, // Mock 24h change
    });
  };

  const handleAddAddress = async (address: string, label: string) => {
    const newAddress: WatchedAddress = {
      addressId: Date.now().toString(),
      userEthAddress: address,
      label: label || 'Unnamed Address',
      network: 'flare',
    };

    const updatedAddresses = [...watchedAddresses, newAddress];
    setWatchedAddresses(updatedAddresses);
    localStorage.setItem('watchedAddresses', JSON.stringify(updatedAddresses));

    // Load balance for the new address
    setLoadingBalances(prev => ({ ...prev, [newAddress.addressId]: true }));
    try {
      const balances = await whaleTracker.getWalletBalance(address);
      const isWhale = await whaleTracker.checkAddressIsWhale(address);
      const addressWithBalance = { ...newAddress, balance: balances, isWhale };

      const finalAddresses = updatedAddresses.map(addr =>
        addr.addressId === newAddress.addressId ? addressWithBalance : addr
      );
      setWatchedAddresses(finalAddresses);
      localStorage.setItem('watchedAddresses', JSON.stringify(finalAddresses));
      updatePortfolioSummary(finalAddresses);
    } catch (error) {
      console.error(`Failed to load balance for new address ${address}:`, error);
    } finally {
      setLoadingBalances(prev => ({ ...prev, [newAddress.addressId]: false }));
    }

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
                <AddressCard
                  key={address.addressId}
                  address={address}
                  loading={loadingBalances[address.addressId]}
                />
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
