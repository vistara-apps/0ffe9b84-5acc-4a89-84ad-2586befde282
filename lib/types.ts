export interface User {
  userId: string;
  walletAddress: string;
  notificationPreferences: NotificationPreferences;
  subscriptionTier: 'free' | 'pro' | 'whale';
  createdAt: Date;
}

export interface NotificationPreferences {
  whaleAlerts: boolean;
  balanceChanges: boolean;
  priceAlerts: boolean;
  email: boolean;
  push: boolean;
}

export interface WatchedAddress {
  addressId: string;
  userEthAddress: string;
  label: string;
  network: 'flare';
  balance?: TokenBalance[];
  isWhale?: boolean;
}

export interface TokenBalance {
  token: string;
  symbol: string;
  amount: string;
  decimals: number;
  valueInFiat?: number;
}

export interface Alert {
  alertId: string;
  userEthAddress: string;
  type: 'whale_transfer' | 'balance_threshold' | 'price_change';
  threshold: number;
  network: 'flare';
  createdAt: Date;
  isActive: boolean;
}

export interface TransactionHistory {
  transactionId: string;
  userEthAddress: string;
  from: string;
  to: string;
  token: string;
  amount: string;
  valueInFiat?: number;
  timestamp: Date;
  network: 'flare';
  type: 'inbound' | 'outbound';
}

export interface WhaleActivity {
  id: string;
  from: string;
  to: string;
  amount: string;
  token: string;
  timestamp: Date;
  txHash: string;
  isSignificant: boolean;
}

export interface PortfolioSummary {
  totalValue: number;
  totalAddresses: number;
  topToken: {
    symbol: string;
    value: number;
  };
  change24h: number;
}
