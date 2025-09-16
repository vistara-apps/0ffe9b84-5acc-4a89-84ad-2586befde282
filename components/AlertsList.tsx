'use client';

import { useState, useEffect } from 'react';
import { Bell, ChevronRight, TrendingUp } from 'lucide-react';
import { WhaleActivity } from '../lib/types';
import { formatAddress, formatTokenAmount, formatTimeAgo } from '../lib/utils';

export function AlertsList() {
  const [alerts, setAlerts] = useState<WhaleActivity[]>([]);

  useEffect(() => {
    // Mock whale activity data
    const mockAlerts: WhaleActivity[] = [
      {
        id: '1',
        from: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C89',
        to: '0x8ba1f109551bD432803012645Hac136c22C501e',
        amount: '10000000000000000000000',
        token: 'FLR',
        timestamp: new Date(Date.now() - 300000), // 5 minutes ago
        txHash: '0x123...',
        isSignificant: true,
      },
    ];
    setAlerts(mockAlerts);
  }, []);

  if (alerts.length === 0) {
    return (
      <div className="text-center py-8">
        <Bell className="w-8 h-8 text-text-muted mx-auto mb-2" />
        <p className="text-text-muted">No recent alerts</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="flex items-center justify-between p-3 bg-background rounded-lg border border-border hover:bg-surface/50 transition-colors duration-200 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Recent Whale Transfer
              </p>
              <p className="text-xs text-text-muted">
                {formatTokenAmount(alert.amount)} {alert.token} • {formatTimeAgo(alert.timestamp)}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-text-muted" />
        </div>
      ))}
    </div>
  );
}
