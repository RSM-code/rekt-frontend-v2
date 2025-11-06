"use client";

import React, { useState } from 'react';
import { X, TrendingUp, Activity, BarChart3, Users } from 'lucide-react';
import type { Pool } from '@rekt/types';
import { StatusBadge } from '../ui/StatusBadge';
import { ProximityIndicator } from '../ui/ProximityIndicator';
import { MiniTVLChart } from '../charts/MiniTVLChart';
import { PoolStats } from '../pools/PoolStats';
import { CombatMetrics } from '../pools/CombatMetrics';
import { PositionsList } from '../pools/PositionsList';
import { cn } from '@/lib/utils';

type TabId = 'chart' | 'combat' | 'stats' | 'positions';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}

const TABS: Tab[] = [
  { id: 'chart', label: 'CHART', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'combat', label: 'COMBAT', icon: <Activity className="w-4 h-4" /> },
  { id: 'stats', label: 'STATS', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'positions', label: 'POSITIONS', icon: <Users className="w-4 h-4" /> },
];

interface PoolDrawerProps {
  pool: Pool | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PoolDrawer: React.FC<PoolDrawerProps> = ({
  pool,
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('chart');

  if (!pool) return null;

  const getProximityColorClass = (proximity: number): string => {
    if (proximity > 80) return 'border-red-500';
    if (proximity > 50) return 'border-yellow-500';
    return 'border-green-500';
  };

  const getProximityTextColor = (proximity: number): string => {
    if (proximity > 80) return 'text-red-500';
    if (proximity > 50) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300",
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={cn(
          "fixed top-0 right-0 z-50 h-full overflow-y-auto w-full md:w-[530px] shadow-2xl transition-transform duration-300",
          "bg-background border-l-2 border-primary",
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        role="dialog"
        aria-modal="true"
        aria-label={`Pool details for ${pool.pair}`}
      >
        {/* Header */}
        <header className="sticky top-0 z-10 px-6 py-4 border-b border-primary bg-background">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-mono uppercase font-bold text-primary">
                {pool.pair}
              </h2>
              <p className="text-sm font-mono text-muted-foreground">
                Pool #{pool.id.slice(-8)} • League {pool.league}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded font-mono text-xl transition-all hover:scale-110 bg-primary text-background"
              aria-label="Close pool drawer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Status & Proximity */}
          <div className="flex items-center gap-3 mt-4">
            <StatusBadge status={pool.status} />
            <ProximityIndicator proximity={pool.proximity} size="sm" />
          </div>

          {/* Tabs */}
          <nav className="flex gap-2 mt-4 overflow-x-auto" role="tablist">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-4 py-2 font-mono text-xs uppercase tracking-widest whitespace-nowrap transition-all flex items-center gap-2 rounded border border-primary",
                  activeTab === tab.id
                    ? "bg-primary text-background"
                    : "bg-transparent text-primary hover:bg-primary/10"
                )}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </header>

        {/* Content */}
        <div className="p-6">
          {/* Tab content */}
          {activeTab === 'chart' && (
            <div className="space-y-4" role="tabpanel" id="panel-chart">
              <h3 className="text-sm font-mono uppercase text-muted-foreground">
                TVL Evolution (30 Days)
              </h3>
              <MiniTVLChart poolId={pool.id} height={250} />
            </div>
          )}

          {activeTab === 'combat' && (
            <div role="tabpanel" id="panel-combat">
              <CombatMetrics pool={pool} />
            </div>
          )}

          {activeTab === 'stats' && (
            <div role="tabpanel" id="panel-stats">
              <PoolStats pool={pool} />
            </div>
          )}

          {activeTab === 'positions' && (
            <div role="tabpanel" id="panel-positions">
              <PositionsList pool={pool} />
            </div>
          )}

          {/* Quick Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 border border-primary rounded bg-card">
              <p className="text-xs font-mono uppercase text-muted-foreground">
                TVL
              </p>
              <p className="text-xl font-mono mt-1 font-bold text-primary">
                ${parseInt(pool.tvl).toLocaleString()}
              </p>
            </div>

            <div
              className={cn(
                "p-4 border rounded bg-card",
                getProximityColorClass(pool.proximity)
              )}
            >
              <p className="text-xs font-mono uppercase text-muted-foreground">
                PROXIMITY
              </p>
              <p
                className={cn(
                  "text-xl font-mono mt-1 font-bold",
                  getProximityTextColor(pool.proximity)
                )}
              >
                {pool.proximity}%
              </p>
            </div>

            <div className="p-4 border border-primary rounded bg-card">
              <p className="text-xs font-mono uppercase text-muted-foreground">
                DYNAMIC FEE
              </p>
              <p className="text-xl font-mono mt-1 font-bold text-primary">
                {pool.dynamicFee}%
              </p>
            </div>

            <div className="p-4 border border-primary rounded bg-card">
              <p className="text-xs font-mono uppercase text-muted-foreground">
                VOLUME 24H
              </p>
              <p className="text-xl font-mono mt-1 font-bold text-primary">
                ${(parseInt(pool.tvl) * 0.12).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-3">
            <button
              className="w-full px-6 py-3 border-2 border-primary font-mono text-sm uppercase tracking-widest transition-all hover:scale-105 hover:bg-primary hover:text-background rounded bg-transparent text-primary"
              aria-label="Add liquidity to pool"
            >
              ADD LIQUIDITY
            </button>
            <button
              className="w-full px-6 py-3 border-2 border-yellow-500 font-mono text-sm uppercase tracking-widest transition-all hover:scale-105 hover:bg-yellow-500 hover:text-background rounded bg-transparent text-yellow-500"
              aria-label="Swap tokens"
            >
              SWAP
            </button>
            <button
              className="w-full px-6 py-3 border-2 border-cyan-500 font-mono text-sm uppercase tracking-widest transition-all hover:scale-105 hover:bg-cyan-500 hover:text-background rounded bg-transparent text-cyan-500"
              aria-label="Remove liquidity from pool"
            >
              REMOVE LIQUIDITY
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
