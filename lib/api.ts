import { FLARE_NETWORK, MOCK_TOKENS } from './constants';
import { TokenBalance, TransactionHistory, WhaleActivity } from './types';

// Flare Network RPC API functions
export class FlareAPI {
  private rpcUrl: string;

  constructor(rpcUrl: string = process.env.FLARE_RPC_URL || FLARE_NETWORK.rpcUrl) {
    this.rpcUrl = rpcUrl;
  }

  private async makeRPCRequest(method: string, params: any[] = []): Promise<any> {
    try {
      const response = await fetch(this.rpcUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: Date.now(),
          method,
          params,
        }),
      });

      if (!response.ok) {
        throw new Error(`RPC request failed: ${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(`RPC error: ${data.error.message}`);
      }

      return data.result;
    } catch (error) {
      console.error('RPC request failed:', error);
      throw error;
    }
  }

  async getBalance(address: string): Promise<string> {
    return await this.makeRPCRequest('eth_getBalance', [address, 'latest']);
  }

  async getTransactionCount(address: string): Promise<string> {
    return await this.makeRPCRequest('eth_getTransactionCount', [address, 'latest']);
  }

  async getBlockNumber(): Promise<string> {
    return await this.makeRPCRequest('eth_blockNumber');
  }

  async getBlockByNumber(blockNumber: string, includeTransactions = false): Promise<any> {
    return await this.makeRPCRequest('eth_getBlockByNumber', [blockNumber, includeTransactions]);
  }

  async getTransactionByHash(txHash: string): Promise<any> {
    return await this.makeRPCRequest('eth_getTransactionByHash', [txHash]);
  }

  async getTransactionReceipt(txHash: string): Promise<any> {
    return await this.makeRPCRequest('eth_getTransactionReceipt', [txHash]);
  }
}

// Token price API (using CoinGecko as fallback)
export class PriceAPI {
  private baseUrl = 'https://api.coingecko.com/api/v3';
  private apiKey = process.env.COINGECKO_API_KEY;

  async getTokenPrice(tokenId: string, currency = 'usd'): Promise<number> {
    try {
      const url = new URL(`${this.baseUrl}/simple/price`);
      url.searchParams.set('ids', tokenId);
      url.searchParams.set('vs_currencies', currency);
      if (this.apiKey) {
        url.searchParams.set('x_cg_demo_api_key', this.apiKey);
      }

      const response = await fetch(url.toString());

      if (!response.ok) {
        throw new Error(`Price API request failed: ${response.status}`);
      }

      const data = await response.json();
      return data[tokenId]?.[currency] || 0;
    } catch (error) {
      console.error('Price API request failed:', error);
      // Fallback to mock data
      const mockToken = MOCK_TOKENS.find(t => t.symbol.toLowerCase() === tokenId.toLowerCase());
      return mockToken?.price || 0;
    }
  }

  async getMultipleTokenPrices(tokenIds: string[], currency = 'usd'): Promise<Record<string, number>> {
    try {
      const url = new URL(`${this.baseUrl}/simple/price`);
      url.searchParams.set('ids', tokenIds.join(','));
      url.searchParams.set('vs_currencies', currency);
      if (this.apiKey) {
        url.searchParams.set('x_cg_demo_api_key', this.apiKey);
      }

      const response = await fetch(url.toString());

      if (!response.ok) {
        throw new Error(`Price API request failed: ${response.status}`);
      }

      const data = await response.json();
      return Object.fromEntries(
        Object.entries(data).map(([tokenId, prices]: [string, any]) => [
          tokenId,
          prices[currency] || 0
        ])
      );
    } catch (error) {
      console.error('Price API request failed:', error);
      // Fallback to mock data
      return Object.fromEntries(
        tokenIds.map(tokenId => {
          const mockToken = MOCK_TOKENS.find(t => t.symbol.toLowerCase() === tokenId.toLowerCase());
          return [tokenId, mockToken?.price || 0];
        })
      );
    }
  }
}

// Whale tracking and analytics
export class WhaleTracker {
  private flareAPI: FlareAPI;
  private priceAPI: PriceAPI;

  constructor() {
    this.flareAPI = new FlareAPI();
    this.priceAPI = new PriceAPI();
  }

  async getWalletBalance(address: string): Promise<TokenBalance[]> {
    try {
      // Get FLR balance
      const balanceHex = await this.flareAPI.getBalance(address);
      const balanceWei = parseInt(balanceHex, 16);
      const balanceFLR = balanceWei / Math.pow(10, 18);

      // Get FLR price
      const flrPrice = await this.priceAPI.getTokenPrice('flare-networks');

      const flrBalance: TokenBalance = {
        token: 'FLR',
        symbol: 'FLR',
        amount: balanceWei.toString(),
        decimals: 18,
        valueInFiat: balanceFLR * flrPrice,
      };

      return [flrBalance];
    } catch (error) {
      console.error('Failed to get wallet balance:', error);
      return [];
    }
  }

  async getTransactionHistory(address: string, limit = 50): Promise<TransactionHistory[]> {
    // This is a simplified implementation
    // In a real app, you'd need to use a blockchain indexer or scan multiple blocks
    try {
      const currentBlock = await this.flareAPI.getBlockNumber();
      const blockNumber = parseInt(currentBlock, 16);

      // Mock transaction data for demonstration
      // In production, this would scan blockchain for actual transactions
      const mockTransactions: TransactionHistory[] = [];

      // Get FLR price for value calculation
      const flrPrice = await this.priceAPI.getTokenPrice('flare-networks');

      for (let i = 0; i < Math.min(limit, 10); i++) {
        const mockTx: TransactionHistory = {
          transactionId: `tx_${Date.now()}_${i}`,
          userEthAddress: address,
          from: Math.random() > 0.5 ? address : `0x${Math.random().toString(16).substr(2, 40)}`,
          to: Math.random() > 0.5 ? `0x${Math.random().toString(16).substr(2, 40)}` : address,
          token: 'FLR',
          amount: (Math.random() * 1000000000000000000).toString(), // Random amount up to 1 FLR
          valueInFiat: Math.random() * 100, // Random value
          timestamp: new Date(Date.now() - Math.random() * 86400000 * 7), // Random time in last 7 days
          network: 'flare',
          type: Math.random() > 0.5 ? 'inbound' : 'outbound',
        };
        mockTransactions.push(mockTx);
      }

      return mockTransactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    } catch (error) {
      console.error('Failed to get transaction history:', error);
      return [];
    }
  }

  async getWhaleActivity(threshold = 100000): Promise<WhaleActivity[]> {
    // Mock whale activity for demonstration
    // In production, this would monitor large transactions in real-time
    const mockActivity: WhaleActivity[] = [
      {
        id: 'whale_1',
        from: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C89',
        to: '0x8ba1f109551bD432803012645Hac136c22C501e',
        amount: '10000000000000000000000', // 10,000 FLR
        token: 'FLR',
        timestamp: new Date(Date.now() - 300000), // 5 minutes ago
        txHash: '0x1234567890abcdef',
        isSignificant: true,
      },
      {
        id: 'whale_2',
        from: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
        to: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
        amount: '50000000000000000000000', // 50,000 FLR
        token: 'FLR',
        timestamp: new Date(Date.now() - 900000), // 15 minutes ago
        txHash: '0xabcdef1234567890',
        isSignificant: true,
      },
    ];

    return mockActivity;
  }

  async checkAddressIsWhale(address: string): Promise<boolean> {
    try {
      const balances = await this.getWalletBalance(address);
      const totalValue = balances.reduce((sum, balance) => sum + (balance.valueInFiat || 0), 0);
      return totalValue >= 1000000; // $1M threshold
    } catch (error) {
      console.error('Failed to check if address is whale:', error);
      return false;
    }
  }
}

// Export singleton instances
export const flareAPI = new FlareAPI();
export const priceAPI = new PriceAPI();
export const whaleTracker = new WhaleTracker();
