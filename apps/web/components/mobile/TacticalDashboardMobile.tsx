"use client";

import React, { useState } from 'react';
import { ArrowRightLeft, TrendingUp, AlertTriangle, Target } from 'lucide-react';
import type { Pool } from '@rekt/types';
import { BottomSheet } from './BottomSheet';
import { FloatingActionButton } from './FloatingActionButton';
import { PoolCardExpanded } from '../pools/PoolCardExpanded';
import { TacticalRadar } from '../gaming/TacticalRadar';
import { PoolsRadar } from '../gaming/PoolsRadar';
import { VolumeMetrics } from '../metrics/VolumeMetrics';
import { cn } from '@/lib/utils';

interface TacticalDashboardMobileProps {
  pools: Pool[];
  selectedPool: Pool | null;
  onPoolSelect: (pool: Pool) => void;
}

export const TacticalDashboardMobile: React.FC<TacticalDashboardMobileProps> = ({
  pools,
  selectedPool,
  onPoolSelect,
}) => {
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [activeView, setActiveView] = useState<'proximity' | 'volume' | 'risk' | 'positions'>('positions');

  const handlePoolClick = (pool: Pool) => {
    onPoolSelect(pool);
    setIsBottomSheetOpen(true);
  };

  const handleCloseBottomSheet = () => {
    setIsBottomSheetOpen(false);
  };

  const handleQuickSwap = () => {
    console.log('%c[REKT] 💱 Quick Swap', 'color: #FFD60A; font-weight: bold;');
    // TODO: Open quick swap modal
  };

  const getProximityColorClass = (proximity: number): string => {
    if (proximity > 80) return 'text-red-500';
    if (proximity > 50) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="lg:hidden min-h-screen bg-background pb-20">
      {/* Sticky Header with View Tabs */}
      <header className="sticky top-0 z-20 border-b border-border bg-background">
        <nav className="flex overflow-x-auto no-scrollbar" role="tablist">
          {[
            { id: 'positions', label: 'Positions', icon: <Target className="w-4 h-4" aria-hidden="true" /> },
            { id: 'proximity', label: 'Proximity', icon: <AlertTriangle className="w-4 h-4" aria-hidden="true" /> },
            { id: 'volume', label: 'Volume', icon: <TrendingUp className="w-4 h-4" aria-hidden="true" /> },
            { id: 'risk', label: 'Risk', icon: <Target className="w-4 h-4" aria-hidden="true" /> },
          ].map((view) => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id as typeof activeView)}
              className={cn(
                "flex-1 min-w-[80px] px-4 py-3 font-mono text-xs uppercase tracking-wider whitespace-nowrap transition-all flex items-center justify-center gap-2",
                activeView === view.id
                  ? "bg-primary text-background border-b-2 border-primary"
                  : "bg-transparent text-muted-foreground hover:bg-primary/10"
              )}
              role="tab"
              aria-selected={activeView === view.id}
              aria-controls={`panel-${view.id}`}
            >
              {view.icon}
              <span className="hidden sm:inline">{view.label}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <main className="p-4">
        {/* Positions View */}
        {activeView === 'positions' && (
          <section className="space-y-3" role="tabpanel" id="panel-positions">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider mb-3 text-primary">
              My Positions
            </h2>
            {pools.slice(0, 6).map((pool) => (
              <article
                key={pool.id}
                className={cn(
                  "p-3 rounded-lg border-2 transition-all active:scale-95 cursor-pointer bg-card",
                  selectedPool?.id === pool.id ? "border-primary" : "border-border"
                )}
                onClick={() => handlePoolClick(pool)}
                role="button"
                tabIndex={0}
                aria-label={`Pool ${pool.token0.symbol}/${pool.token1.symbol}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-mono font-bold text-foreground">
                    {pool.token0.symbol}/{pool.token1.symbol}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-1 rounded bg-primary text-background">
                    L{pool.league}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-muted-foreground">
                    TVL: ${typeof pool.tvl === 'string' ? parseFloat(pool.tvl).toLocaleString() : pool.tvl.toLocaleString()}
                  </span>
                  <span className={getProximityColorClass(pool.proximity)}>
                    {pool.proximity}% proximity
                  </span>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Proximity View - Radar */}
        {activeView === 'proximity' && (
          <section className="space-y-3" role="tabpanel" id="panel-proximity">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider mb-3 text-primary">
              Proximity Radar
            </h2>
            <div className="rounded-lg overflow-hidden bg-card">
              <TacticalRadar
                pools={pools}
                width={Math.min(400, window.innerWidth - 32)}
                height={Math.min(400, window.innerWidth - 32)}
                onPoolClick={handlePoolClick}
                onPoolHover={() => {}}
              />
            </div>

            {/* Quick Stats */}
            <aside className="grid grid-cols-3 gap-2 mt-4" aria-label="Proximity statistics">
              <div className="p-3 rounded-lg text-center bg-card">
                <div className="text-base font-mono font-bold text-green-500">
                  {pools.filter(p => p.proximity < 50).length}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground">Safe</div>
              </div>
              <div className="p-3 rounded-lg text-center bg-card">
                <div className="text-base font-mono font-bold text-yellow-500">
                  {pools.filter(p => p.proximity >= 50 && p.proximity <= 80).length}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground">Warning</div>
              </div>
              <div className="p-3 rounded-lg text-center bg-card">
                <div className="text-base font-mono font-bold text-red-500">
                  {pools.filter(p => p.proximity > 80).length}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground">Danger</div>
              </div>
            </aside>
          </section>
        )}

        {/* Volume View */}
        {activeView === 'volume' && (
          <section className="space-y-3" role="tabpanel" id="panel-volume">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider mb-3 text-primary">
              Volume Metrics
            </h2>
            <VolumeMetrics poolsCount={pools.length} />
          </section>
        )}

        {/* Risk View - League Radar */}
        {activeView === 'risk' && (
          <section className="space-y-3" role="tabpanel" id="panel-risk">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider mb-3 text-primary">
              Risk Distribution
            </h2>
            <div className="rounded-lg overflow-hidden bg-card">
              <PoolsRadar
                pools={pools}
                width={Math.min(400, window.innerWidth - 32)}
                height={Math.min(400, window.innerWidth - 32)}
                onPoolClick={handlePoolClick}
              />
            </div>

            {/* League Distribution */}
            <aside className="space-y-2 mt-4" aria-label="League distribution">
              {[1, 2, 3].map((league) => (
                <div key={league} className="flex items-center justify-between p-3 rounded-lg bg-card">
                  <span className="text-sm font-mono text-muted-foreground">
                    League {league}
                  </span>
                  <span className="text-base font-mono font-bold text-primary">
                    {pools.filter(p => p.league === league).length}
                  </span>
                </div>
              ))}
            </aside>
          </section>
        )}
      </main>

      {/* Bottom Sheet for Pool Details */}
      <BottomSheet
        isOpen={isBottomSheetOpen}
        onClose={handleCloseBottomSheet}
        title={selectedPool ? `${selectedPool.token0.symbol}/${selectedPool.token1.symbol}` : ''}
      >
        {selectedPool && (
          <PoolCardExpanded pool={selectedPool} onCollapse={handleCloseBottomSheet} />
        )}
      </BottomSheet>

      {/* Floating Action Button for Quick Swap */}
      <FloatingActionButton
        icon={<ArrowRightLeft className="w-6 h-6" />}
        label="Quick Swap"
        onClick={handleQuickSwap}
        variant="warning"
        position="bottom-right"
      />
    </div>
  );
};
