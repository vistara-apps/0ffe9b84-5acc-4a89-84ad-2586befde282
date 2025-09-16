'use client';

import { useState } from 'react';
import { cn } from '../lib/utils';

interface AlertToggleProps {
  label: string;
  description?: string;
  defaultEnabled?: boolean;
  onChange?: (enabled: boolean) => void;
  variant?: 'on' | 'off';
}

export function AlertToggle({ 
  label, 
  description, 
  defaultEnabled = false, 
  onChange,
  variant 
}: AlertToggleProps) {
  const [enabled, setEnabled] = useState(defaultEnabled);

  const handleToggle = () => {
    const newState = !enabled;
    setEnabled(newState);
    onChange?.(newState);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
      <div className="flex-1">
        <h4 className="font-medium text-foreground">{label}</h4>
        {description && (
          <p className="text-sm text-text-muted mt-1">{description}</p>
        )}
      </div>
      
      <button
        onClick={handleToggle}
        className={cn(
          'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50',
          enabled ? 'bg-primary' : 'bg-surface border border-border'
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200',
            enabled ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  );
}
