"use client";

import React, { useState, useEffect } from 'react';
import { X, TrendingUp, Activity, BarChart3, Users, Minimize2 } from 'lucide-react';
import type { Pool } from '@rekt/types';
import { StatusBadge } from '../ui/StatusBadge';
import { ProximityIndicator } from '../ui/ProximityIndicator';
import { MiniTVLChart } from '../charts/MiniTVLChart';
import { PoolStats } from '../pools/PoolStats';
import { CombatMetrics } from '../pools/CombatMetrics';
import { PositionsList } from '../pools/PositionsList';
import { cn } from '@/lib/utils';

const COMPONENT_VERSION = "2.0.0-expand-in-place";

type TabId = 'chart' | 'combat' | 'stats' | 'positions';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}

const TABS: Tab[] = [
  { id: 'chart', label: 'CHART', icon: <TrendingUp className="w-3 h-3" aria-hidden="true" /> },
  { id: 'combat', label: 'COMBAT', icon: <Activity className="w-3 h-3" aria-hidden="true" /> },
  { id: 'stats', label: 'STATS', icon: <BarChart3 className="w-3 h-3" aria-hidden="true" /> },
  { id: 'positions', label: 'POSITIONS', icon: <Users className="w-3 h-3" aria-hidden="true" /> },
];

interface PoolCardExpandedProps {
  pool: Pool;
  onCollapse: () => void;
}

export const PoolCardExpanded: React.FC<PoolCardExpandedProps> = ({ pool, onCollapse }) => {
  const [activeTab, setActiveTab] = useState<TabId>('chart');

  // Version stamp on mount
  useEffect(() => {
    const pair = `${pool.token0.symbol}/${pool.token1.symbol}`;
    console.log(`%c[REKT] 📦 Expanded: ${pair}`, 'color: #FFD60A; font-weight: bold;');
  }, [pool.id, pool.token0.symbol, pool.token1.symbol]);

  return (
    <article
      className="animate-scale-in rounded-lg border-2 border-primary bg-background overflow-hidden shadow-lg shadow-red-500/30"
    >
      {/* Header */}
      <header
        className="p-4 border-b border-primary bg-card"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-mono uppercase font-bold text-primary">
              {pool.token0.symbol}/{pool.token1.symbol}
            </h3>
            <p className="text-xs font-mono text-muted-foreground">
              Pool #{pool.id.slice(-8)} • League {pool.league}
            </p>
          </div>
          <button
            onClick={onCollapse}
            className="w-8 h-8 flex items-center justify-center rounded bg-primary text-primary-foreground transition-all hover:scale-110"
            aria-label="Collapse pool details"
          >
            <Minimize2 className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Status & Proximity */}
        <div className="flex items-center gap-2 mb-3">
          <StatusBadge status={pool.status} />
          <ProximityIndicator proximity={pool.proximity} size="sm" />
        </div>

        {/* Tabs */}
        <nav className="flex gap-1 overflow-x-auto" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                console.log(`%c[REKT] 📑 Tab: ${tab.id.toUpperCase()}`, 'color: #FFD60A;');
                setActiveTab(tab.id);
              }}
              className={cn(
                "px-3 py-1.5 font-mono text-xs uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 rounded border border-primary",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-transparent text-primary"
              )}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <div className="p-4 max-h-[500px] overflow-y-auto" role="tabpanel" id={`panel-${activeTab}`}>
        {activeTab === 'chart' && (
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-muted-foreground">
              TVL Evolution (30 Days)
            </h4>
            <MiniTVLChart poolId={pool.id} height={200} />
          </div>
        )}

        {activeTab === 'combat' && (
          <CombatMetrics pool={pool} />
        )}

        {activeTab === 'stats' && (
          <PoolStats pool={pool} />
        )}

        {activeTab === 'positions' && (
          <PositionsList pool={pool} />
        )}
      </div>

      {/* Footer - Quick Actions */}
      <footer
        className="p-3 border-t border-primary bg-card flex gap-2"
      >
        <button
          className="flex-1 px-3 py-2 border border-primary bg-transparent text-primary font-mono text-xs uppercase tracking-wider transition-all hover:scale-105 hover:bg-primary hover:text-primary-foreground rounded"
          aria-label="Add liquidity to pool"
        >
          Add LP
        </button>
        <button
          className="flex-1 px-3 py-2 border border-yellow-500 bg-transparent text-yellow-500 font-mono text-xs uppercase tracking-wider transition-all hover:scale-105 hover:bg-yellow-500 hover:text-primary-foreground rounded"
          aria-label="Swap tokens"
        >
          Swap
        </button>
      </footer>
    </article>
  );
};
