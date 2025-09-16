'use client';

import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { TransactionHistory } from '../lib/types';
import { formatAddress, formatTokenAmount, formatTimeAgo, formatCurrency, cn } from '../lib/utils';

interface TransactionItemProps {
  transaction: TransactionHistory;
  variant?: 'inbound' | 'outbound';
}

export function TransactionItem({ transaction, variant }: TransactionItemProps) {
  const isInbound = variant === 'inbound' || transaction.type === 'inbound';
  
  return (
    <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border hover:bg-surface/50 transition-colors duration-200">
      <div className="flex items-center gap-3">
        <div className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center',
          isInbound ? 'bg-accent/20' : 'bg-red-400/20'
        )}>
          {isInbound ? (
            <ArrowDownLeft className="w-5 h-5 text-accent" />
          ) : (
            <ArrowUpRight className="w-5 h-5 text-red-400" />
          )}
        </div>
        
        <div>
          <p className="font-medium text-foreground">
            {isInbound ? 'Received' : 'Sent'} {transaction.token}
          </p>
          <p className="text-sm text-text-muted">
            {isInbound ? 'From' : 'To'} {formatAddress(isInbound ? transaction.from : transaction.to)}
          </p>
        </div>
      </div>

      <div className="text-right">
        <p className={cn(
          'font-semibold',
          isInbound ? 'text-accent' : 'text-red-400'
        )}>
          {isInbound ? '+' : '-'}{formatTokenAmount(transaction.amount)} {transaction.token}
        </p>
        <p className="text-sm text-text-muted">
          {transaction.valueInFiat && formatCurrency(transaction.valueInFiat)}
        </p>
        <p className="text-xs text-text-muted">
          {formatTimeAgo(transaction.timestamp)}
        </p>
      </div>
    </div>
  );
}
