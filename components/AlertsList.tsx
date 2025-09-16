'use client';

import { useState, useEffect } from 'react';
import { Bell, ChevronRight, TrendingUp, Loader2 } from 'lucide-react';
import { WhaleActivity } from '../lib/types';
import { formatAddress, formatTokenAmount, formatTimeAgo } from '../lib/utils';
import { whaleTracker } from '../lib/api';

export function AlertsList() {
  const [alerts, setAlerts] = useState<WhaleActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWhaleActivity();
  }, []);

  const loadWhaleActivity = async () => {
    setLoading(true);
    try {
      const whaleActivity = await whaleTracker.getWhaleActivity();
      setAlerts(whaleActivity);
    } catch (error) {
      console.error('Failed to load whale activity:', error);
      setAlerts([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-primary" />
        <p className="text-text-muted">Loading whale activity...</p>
      </div>
    );
  }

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
