'use client';

import { useState } from 'react';
import { MoreHorizontal, ExternalLink, Copy, Star, Loader2 } from 'lucide-react';
import { WatchedAddress } from '../lib/types';
import { formatAddress, formatCurrency, cn } from '../lib/utils';

interface AddressCardProps {
  address: WatchedAddress;
  variant?: 'default';
  loading?: boolean;
}

export function AddressCard({ address, variant = 'default', loading = false }: AddressCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const totalValue = address.balance?.reduce((sum, token) =>
    sum + (token.valueInFiat || 0), 0
  ) || 0;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(address.userEthAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExternalLink = () => {
    window.open(`https://flare-explorer.flare.network/address/${address.userEthAddress}`, '_blank');
  };

  return (
    <div className={cn(
      'flex items-center justify-between p-4 rounded-lg border transition-colors duration-200',
      'bg-background border-border hover:bg-surface/50'
    )}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
          {loading ? (
            <Loader2 className="w-5 h-5 text-white animate-spin" />
          ) : (
            <span className="text-white font-medium text-sm">
              {address.label.charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-foreground">{address.label}</h4>
            {address.isWhale && !loading && (
              <Star className="w-4 h-4 text-accent fill-current" />
            )}
          </div>
          <p className="text-sm text-text-muted">
            {formatAddress(address.userEthAddress)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-semibold text-foreground">
            {formatCurrency(totalValue)}
          </p>
          <p className="text-sm text-text-muted">
            {address.balance?.[0]?.symbol || 'FLR'}
          </p>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-surface rounded-md transition-colors duration-200"
          >
            <MoreHorizontal className="w-4 h-4 text-text-muted" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-surface border border-border rounded-md shadow-modal z-10 min-w-[160px]">
              <button
                onClick={handleCopy}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-background transition-colors duration-200"
              >
                <Copy className="w-4 h-4" />
                {copied ? 'Copied!' : 'Copy Address'}
              </button>
              <button
                onClick={handleExternalLink}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-background transition-colors duration-200"
              >
                <ExternalLink className="w-4 h-4" />
                View on Explorer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
