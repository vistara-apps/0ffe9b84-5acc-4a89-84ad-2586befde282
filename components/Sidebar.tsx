'use client';

import { cn } from '../lib/utils';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Settings as SettingsIcon,
  ChevronLeft
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: 'dashboard' | 'transactions' | 'settings') => void;
}

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', name: 'Transactions', icon: ArrowLeftRight },
  { id: 'settings', name: 'Settings', icon: SettingsIcon },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-80 bg-surface border-r border-border min-h-screen p-6">
      <div className="flex items-center gap-3 mb-8">
        <ChevronLeft className="w-6 h-6 text-text-muted" />
        <div>
          <h1 className="text-xl font-semibold text-foreground">Whale Watcher</h1>
          <p className="text-sm text-text-muted">Monitor & Track</p>
        </div>
      </div>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as any)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors duration-200',
                isActive 
                  ? 'bg-primary text-white' 
                  : 'text-text-muted hover:text-foreground hover:bg-background'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
