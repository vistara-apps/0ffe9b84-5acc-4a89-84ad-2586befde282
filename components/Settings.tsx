'use client';

import { useState } from 'react';
import { Bell, User, CreditCard, Shield, HelpCircle } from 'lucide-react';
import { AlertToggle } from './AlertToggle';
import { SUBSCRIPTION_TIERS } from '../lib/constants';

export function Settings() {
  const [currentTier, setCurrentTier] = useState<'free' | 'pro' | 'whale'>('free');

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Settings</h1>
        <p className="text-text-muted">Manage your account and preferences</p>
      </div>

      {/* Notification Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
        </div>
        
        <div className="space-y-3">
          <AlertToggle
            label="Whale Transfer Alerts"
            description="Get notified when large transfers occur"
            defaultEnabled={true}
          />
          <AlertToggle
            label="Balance Threshold Alerts"
            description="Alert when wallet balances cross your set thresholds"
            defaultEnabled={false}
          />
          <AlertToggle
            label="Price Change Alerts"
            description="Notify when token prices change significantly"
            defaultEnabled={true}
          />
          <AlertToggle
            label="Email Notifications"
            description="Receive alerts via email"
            defaultEnabled={false}
          />
        </div>
      </div>

      {/* Account Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Account</h2>
        </div>
        
        <div className="card p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Display Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="input w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="input w-full"
            />
          </div>
        </div>
      </div>

      {/* Subscription */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Subscription</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(SUBSCRIPTION_TIERS).map(([key, tier]) => (
            <div
              key={key}
              className={`card p-4 cursor-pointer transition-colors duration-200 ${
                currentTier === key ? 'ring-2 ring-primary' : 'hover:bg-surface/80'
              }`}
              onClick={() => setCurrentTier(key as any)}
            >
              <div className="text-center space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
                <div>
                  <span className="text-2xl font-bold text-foreground">
                    ${tier.price}
                  </span>
                  <span className="text-text-muted">/month</span>
                </div>
                <ul className="space-y-1 text-sm text-text-muted">
                  {tier.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                {currentTier === key && (
                  <div className="text-sm text-primary font-medium">Current Plan</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Security</h2>
        </div>
        
        <div className="card p-4 space-y-4">
          <button className="btn-secondary w-full">
            Change Password
          </button>
          <button className="btn-secondary w-full">
            Two-Factor Authentication
          </button>
          <button className="btn-secondary w-full text-red-400 hover:text-red-300">
            Delete Account
          </button>
        </div>
      </div>

      {/* Help */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Help & Support</h2>
        </div>
        
        <div className="card p-4 space-y-3">
          <button className="btn-secondary w-full text-left">
            Documentation
          </button>
          <button className="btn-secondary w-full text-left">
            Contact Support
          </button>
          <button className="btn-secondary w-full text-left">
            Feature Requests
          </button>
        </div>
      </div>
    </div>
  );
}
