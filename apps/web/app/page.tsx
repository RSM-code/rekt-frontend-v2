"use client";

import { useState, useEffect } from "react";
import { TacticalDashboard } from "@/components/TacticalDashboard";
import { TopBar } from "@/components/layout/TopBar";
import { BottomBar } from "@/components/layout/BottomBar";
// import { PoolDrawer } from "@/components/drawer/PoolDrawer"; // DISABLED - Using expand-in-place now
import type { Pool } from "@rekt/types";

const DASHBOARD_VERSION = "2.0.0-expand-in-place";
const BUILD_TIMESTAMP = new Date().toISOString();

export default function Home() {
  // Version stamp on mount
  useEffect(() => {
    console.log(`%c[REKT] 🚀 Dashboard Loaded ${DASHBOARD_VERSION}`, 'color: #FF1E3C; font-weight: bold; font-size: 16px;');
  }, []);

  const handlePoolClick = (pool: Pool) => {
    console.log(`%c[REKT] 🎯 Pool Selected: ${pool.token0.symbol}/${pool.token1.symbol}`, 'color: #00FF41; font-weight: bold;');
    // Expand-in-place is handled internally by TacticalDashboard
    // No drawer needed anymore
  };

  const handleWalletClick = () => {
    console.log('%c[REKT] 💼 Wallet Connection', 'color: #FF1E3C; font-weight: bold;', {
      action: 'connect_wallet',
      timestamp: new Date().toISOString(),
    });
    // TODO: Implement Keplr wallet connection
  };

  const handleSettingsClick = () => {
    console.log('%c[REKT] ⚙️  Settings Panel', 'color: #00FFFF; font-weight: bold;', {
      action: 'open_settings',
      timestamp: new Date().toISOString(),
    });
    // TODO: Open settings modal
  };

  const handleMenuClick = () => {
    console.log('%c[REKT] 📱 Mobile Menu', 'color: #FFD60A; font-weight: bold;', {
      action: 'toggle_menu',
      timestamp: new Date().toISOString(),
    });
    // TODO: Toggle mobile menu drawer
  };

  const handleModeChange = (mode: string) => {
    console.log('%c[REKT] 🎯 Mode Switch', 'color: #00FF41; font-weight: bold;', {
      action: 'change_mode',
      mode,
      timestamp: new Date().toISOString(),
    });
    // TODO: Load mode-specific dashboard configuration
  };

  return (
    <div className="min-h-screen bg-background">
      <TopBar
        onWalletClick={handleWalletClick}
        onSettingsClick={handleSettingsClick}
        onMenuClick={handleMenuClick}
      />

      <div
        className="pt-[var(--header-height)] pb-[var(--bottom-bar-height)]"
        style={{ minHeight: '100vh' }}
      >
        <TacticalDashboard onPoolClick={handlePoolClick} />
      </div>

      <BottomBar
        activeMode="runner"
        onModeChange={handleModeChange}
      />

      {/* PoolDrawer REMOVED - Using expand-in-place in TacticalDashboard instead */}
    </div>
  )
}
