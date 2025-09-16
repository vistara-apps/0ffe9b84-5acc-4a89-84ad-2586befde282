'use client';

import { useState } from 'react';
import { MoreHorizontal, ExternalLink, Copy, Star } from 'lucide-react';
import { WatchedAddress } from '../lib/types';
import { formatAddress, formatCurrency, cn } from '../lib/utils';

interface AddressCardProps {
  address: WatchedAddress;
  variant?: 'default';
}

export function AddressCard({ address, variant = 'default' }: AddressCardProps) {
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
      'bg-gray-900 border-gray-700 hover:bg-gray-800/50'
    )}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
          <span className="text-white font-medium text-sm">
            {address.label.charAt(0).toUpperCase()}
          </span>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-gray-100">{address.label}</h4>
            {address.isWhale && (
              <Star className="w-4 h-4 text-green-400 fill-current" />
            )}
          </div>
          <p className="text-sm text-gray-400">
            {formatAddress(address.userEthAddress)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-semibold text-gray-100">
            {formatCurrency(totalValue)}
          </p>
          <p className="text-sm text-gray-400">
            {address.balance?.[0]?.symbol || 'FLR'}
          </p>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-gray-800 rounded-md transition-colors duration-200"
          >
            <MoreHorizontal className="w-4 h-4 text-gray-400" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-gray-800 border border-gray-700 rounded-md shadow-xl z-10 min-w-[160px]">
              <button
                onClick={handleCopy}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-100 hover:bg-gray-900 transition-colors duration-200"
              >
                <Copy className="w-4 h-4" />
                {copied ? 'Copied!' : 'Copy Address'}
              </button>
              <button
                onClick={handleExternalLink}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-100 hover:bg-gray-900 transition-colors duration-200"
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
