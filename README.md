# Whale Watcher - Base Mini App

A comprehensive Flare Network whale tracking application built as a Base Mini App. Monitor wallet balances, track whale transfers, receive alerts, and analyze portfolio performance.

## Features

- **Real-time Balance & Valuation**: Track FLR and token balances with real-time fiat conversion
- **Whale Transfer Alerts**: Get notified of significant token movements and large wallet activity
- **Historical Transaction & Analytics**: View past transactions and analyze portfolio performance
- **Data Export & Sharing**: Download transaction history as CSV files
- **Address Tagging & Watchlists**: Tag addresses and create custom watchlists

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain Integration**: MiniKit + OnchainKit for Base integration
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout
- **Network**: Flare Network support

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Base Wallet**:
   Navigate to `http://localhost:3000` in your Base Wallet or compatible browser

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main dashboard page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles and Tailwind
├── components/            # React components
│   ├── Dashboard.tsx      # Main dashboard view
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── AddressCard.tsx    # Wallet address display
│   ├── BalanceDisplay.tsx # Token balance component
│   ├── TransactionItem.tsx# Transaction list item
│   ├── AlertsList.tsx     # Whale alerts display
│   ├── AlertToggle.tsx    # Settings toggle component
│   ├── WatchlistInput.tsx # Add address form
│   ├── Transactions.tsx   # Transaction history page
│   └── Settings.tsx       # Settings and preferences
├── lib/                   # Utilities and types
│   ├── types.ts          # TypeScript type definitions
│   ├── utils.ts          # Helper functions
│   └── constants.ts      # App constants
└── public/               # Static assets
```

## Key Components

### Dashboard
- Portfolio overview with total value and statistics
- Watched addresses with real-time balances
- Recent whale activity alerts
- Quick address addition

### Transactions
- Complete transaction history
- Filter by type (inbound/outbound)
- Search functionality
- CSV export capability

### Settings
- Notification preferences
- Account management
- Subscription tier selection
- Security settings

## Design System

The app uses a custom dark theme design system with:

- **Colors**: Dark background with blue primary and green accent
- **Typography**: Inter font with semantic text sizes
- **Spacing**: Consistent 4px base unit system
- **Components**: Reusable UI components with variants
- **Animations**: Smooth transitions with cubic-bezier easing

## Subscription Tiers

- **Free**: 5 alerts, 3 addresses, basic tracking
- **Pro ($5/mo)**: 50 alerts, 20 addresses, advanced analytics
- **Whale ($15/mo)**: Unlimited alerts and addresses, team access

## API Integration

### Flare Network RPC API

**Base URL**: `https://flare-api.flare.network/ext/bc/C/rpc`

**Key Endpoints**:
- `eth_getBalance`: Get FLR balance for an address
- `eth_getTransactionCount`: Get transaction count for an address
- `eth_blockNumber`: Get current block number
- `eth_getBlockByNumber`: Get block data with transactions
- `eth_getTransactionByHash`: Get transaction details
- `eth_getTransactionReceipt`: Get transaction receipt

**Rate Limits**: Standard Ethereum RPC rate limits apply

### Token Price API (CoinGecko)

**Base URL**: `https://api.coingecko.com/api/v3`

**Key Endpoints**:
- `GET /simple/price`: Get current token prices
  - Parameters: `ids`, `vs_currencies`
  - Example: `/simple/price?ids=flare-networks&vs_currencies=usd`

**Rate Limits**: 10-50 requests/minute (depending on API key)

### Push Notification Service

**Service**: Firebase Cloud Messaging (recommended)

**Setup**:
1. Create Firebase project
2. Enable Cloud Messaging
3. Configure server key for backend notifications
4. Implement client-side token registration

### Environment Variables

```bash
# Required
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key

# Optional (with defaults)
FLARE_RPC_URL=https://flare-api.flare.network/ext/bc/C/rpc
COINGECKO_API_KEY=your_coingecko_api_key
```

### API Error Handling

The app implements comprehensive error handling:
- Network timeouts with retry logic
- Fallback to mock data when APIs are unavailable
- User-friendly error messages
- Graceful degradation of features

## Development

### Adding New Features

1. Define types in `lib/types.ts`
2. Create components in `components/`
3. Add utility functions to `lib/utils.ts`
4. Update constants in `lib/constants.ts`

### Styling Guidelines

- Use Tailwind CSS classes
- Follow the design system tokens
- Implement mobile-first responsive design
- Use semantic color names (primary, accent, surface)

## Deployment

The app is optimized for deployment on Vercel or similar platforms that support Next.js 15.

## License

MIT License - see LICENSE file for details
