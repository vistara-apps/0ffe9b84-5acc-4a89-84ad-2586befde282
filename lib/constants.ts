export const FLARE_NETWORK = {
  chainId: 14,
  name: 'Flare Network',
  symbol: 'FLR',
  rpcUrl: 'https://flare-api.flare.network/ext/bc/C/rpc',
  explorerUrl: 'https://flare-explorer.flare.network',
};

export const SUBSCRIPTION_TIERS = {
  free: {
    name: 'Free',
    price: 0,
    alerts: 5,
    addresses: 3,
    features: ['Basic tracking', 'Limited alerts', 'Basic analytics'],
  },
  pro: {
    name: 'Pro',
    price: 5,
    alerts: 50,
    addresses: 20,
    features: ['Advanced alerts', 'Historical data', 'Export features'],
  },
  whale: {
    name: 'Whale',
    price: 15,
    alerts: -1, // unlimited
    addresses: -1, // unlimited
    features: ['Unlimited alerts', 'Team access', 'Priority support', 'Advanced analytics'],
  },
};

export const WHALE_THRESHOLD = 1000000; // $1M USD

export const MOCK_TOKENS = [
  { symbol: 'FLR', name: 'Flare', decimals: 18, price: 0.025 },
  { symbol: 'SGB', name: 'Songbird', decimals: 18, price: 0.008 },
  { symbol: 'WFLR', name: 'Wrapped Flare', decimals: 18, price: 0.025 },
  { symbol: 'USDC', name: 'USD Coin', decimals: 6, price: 1.00 },
];

export const ALERT_TYPES = {
  whale_transfer: 'Whale Transfer',
  balance_threshold: 'Balance Threshold',
  price_change: 'Price Change',
} as const;
