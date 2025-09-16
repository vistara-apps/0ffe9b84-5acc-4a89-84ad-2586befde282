'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';
import { TokenBalance } from '../lib/types';
import { formatCurrency, formatTokenAmount, cn } from '../lib/utils';

interface BalanceDisplayProps {
  balance: TokenBalance;
  variant?: 'token' | 'fiat';
  showChange?: boolean;
  change24h?: number;
}

export function BalanceDisplay({ 
  balance, 
  variant = 'fiat', 
  showChange = false,
  change24h = 0 
}: BalanceDisplayProps) {
  const isPositiveChange = change24h >= 0;

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        {variant === 'fiat' ? (
          <span className="text-lg font-semibold text-foreground">
            {formatCurrency(balance.valueInFiat || 0)}
          </span>
        ) : (
          <span className="text-lg font-semibold text-foreground">
            {formatTokenAmount(balance.amount, balance.decimals)} {balance.symbol}
          </span>
        )}
        
        {showChange && (
          <div className={cn(
            'flex items-center gap-1 text-sm',
            isPositiveChange ? 'text-accent' : 'text-red-400'
          )}>
            {isPositiveChange ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{Math.abs(change24h).toFixed(2)}%</span>
          </div>
        )}
      </div>
      
      {variant === 'fiat' && (
        <p className="text-sm text-text-muted">
          {formatTokenAmount(balance.amount, balance.decimals)} {balance.symbol}
        </p>
      )}
      
      {variant === 'token' && balance.valueInFiat && (
        <p className="text-sm text-text-muted">
          {formatCurrency(balance.valueInFiat)}
        </p>
      )}
    </div>
  );
}
