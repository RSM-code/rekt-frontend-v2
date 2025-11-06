"use client";

import React from 'react';
import type { Pool } from '@rekt/types';
import { formatCompact, cn } from '@/lib/utils';

interface PoolCardMiniProps {
  pool: Pool;
  onExpand: () => void;
}

/**
 * PoolCardMini - Compact pool preview for reduced quadrant views
 * Shows essential info + quick actions
 */
export const PoolCardMini: React.FC<PoolCardMiniProps> = ({ pool, onExpand }) => {
  const tvlNumber = typeof pool.tvl === 'string' ? parseFloat(pool.tvl) : pool.tvl;

  const getProximityColorClass = (proximity: number): string => {
    if (proximity > 80) return 'text-red-500';
    if (proximity > 50) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getProximityBgClass = (proximity: number): string => {
    if (proximity > 80) return 'bg-red-500';
    if (proximity > 50) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <article
      className="p-3 rounded border-2 border-primary bg-card transition-all hover:shadow-lg"
    >
      {/* Header */}
      <header className="flex items-center justify-between mb-2">
        <h3 className="font-mono text-sm font-bold text-primary">
          {pool.token0.symbol}/{pool.token1.symbol}
        </h3>
        <span
          className="px-2 py-0.5 text-[9px] font-mono font-bold rounded bg-primary text-primary-foreground"
          aria-label={`League ${pool.league}`}
        >
          L{pool.league}
        </span>
      </header>

      {/* TVL + Proximity */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-muted-foreground">
            TVL
          </span>
          <span className="text-sm font-mono font-bold text-foreground">
            ${formatCompact(tvlNumber)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-muted-foreground">
            Proximity
          </span>
          <span
            className={cn("text-xs font-mono font-bold", getProximityColorClass(pool.proximity))}
          >
            {pool.proximity}%
          </span>
        </div>

        {/* Proximity bar */}
        <div className="h-1 rounded-full overflow-hidden bg-muted" role="progressbar" aria-valuenow={pool.proximity} aria-valuemin={0} aria-valuemax={100}>
          <div
            className={cn("h-full transition-all duration-300", getProximityBgClass(pool.proximity))}
            style={{ width: `${pool.proximity}%` }}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2">
        <button
          onClick={onExpand}
          className="flex-1 px-3 py-1.5 border border-primary bg-transparent text-primary font-mono text-xs uppercase tracking-wider transition-all hover:scale-105 hover:bg-primary hover:text-primary-foreground rounded"
          aria-label="View pool details"
        >
          Details
        </button>
        <button
          className="flex-1 px-3 py-1.5 border border-yellow-500 bg-transparent text-yellow-500 font-mono text-xs uppercase tracking-wider transition-all hover:scale-105 hover:bg-yellow-500 hover:text-primary-foreground rounded"
          aria-label="Swap tokens"
        >
          Swap
        </button>
      </div>
    </article>
  );
};
