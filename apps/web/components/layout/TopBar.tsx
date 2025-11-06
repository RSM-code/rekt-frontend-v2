"use client";

import React from 'react';
import { Menu, Settings, Wallet } from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle';
import { NotificationTicker } from '../ui/NotificationTicker';

interface TopBarProps {
  onMenuClick?: () => void;
  onSettingsClick?: () => void;
  onWalletClick?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onMenuClick,
  onSettingsClick,
  onWalletClick,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-background border-b border-border">
      <div className="container mx-auto px-4 h-full flex items-center">
        {/* Logo + Notification Ticker */}
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold cursor-pointer select-none font-mono tracking-wider text-primary">
            REKT
          </h1>

          {/* Separator */}
          <div className="hidden md:block h-4 w-px bg-border/40" aria-hidden="true" />

          {/* Notification Ticker */}
          <div className="hidden md:block">
            <NotificationTicker />
          </div>
        </div>

        {/* Right side: Wallet + Settings - pushed to the right */}
        <nav className="ml-auto flex items-center gap-2">
          {/* Wallet Button */}
          <button
            onClick={onWalletClick}
            className="px-3 py-2 rounded-lg bg-card border border-primary text-card-foreground transition-all hover:scale-105 flex items-center gap-2 font-mono text-xs font-medium"
            aria-label="Connect wallet"
          >
            <Wallet className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Connect</span>
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Settings Button */}
          <button
            onClick={onSettingsClick}
            className="hidden md:block p-2 rounded-lg bg-card border border-border text-card-foreground transition-all hover:scale-105"
            aria-label="Open settings"
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-lg bg-card border border-border text-card-foreground transition-all hover:scale-105"
            aria-label="Open menu"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  );
};
