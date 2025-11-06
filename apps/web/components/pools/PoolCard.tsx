"use client";

import React from 'react';
import type { Pool, PoolStatus } from '@rekt/types';
import { League } from '@rekt/types';
import { formatCompact, getConditionalShadow, cn } from '@/lib/utils';

interface PoolCardProps {
  pool: Pool;
  isSelected?: boolean;
  onClick?: () => void;
}

const getRankColorClass = (rank: number, total: number): string => {
  const percentile = (rank / total) * 100;
  if (percentile <= 15) return 'text-red-500'; // Bottom 15% (at-risk)
  if (percentile <= 50) return 'text-yellow-500'; // Bottom half
  return 'text-green-500'; // Top half
};

const getStatusColorClass = (status: PoolStatus): string => {
  switch (status) {
    case 'ACTIVE':
      return 'bg-green-500';
    case 'PENDING':
      return 'bg-yellow-500';
    case 'PROBATION':
      return 'bg-yellow-500';
    case 'RECOVERING':
      return 'bg-cyan-500';
    case 'REKT':
      return 'bg-red-500';
    case 'EXTINCT':
      return 'bg-muted-foreground';
    default:
      return 'bg-blue-500';
  }
};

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

const getProximitySVGColor = (proximity: number): string => {
  if (proximity > 80) return '#ef4444'; // red-500
  if (proximity > 50) return '#eab308'; // yellow-500
  return '#22c55e'; // green-500
};

export const PoolCard: React.FC<PoolCardProps> = ({ pool, isSelected = false, onClick }) => {
  // Mock 24h change (will come from backend)
  const change24h = (Math.random() * 20 - 10).toFixed(2);
  const isPositive = parseFloat(change24h) >= 0;

  // Parse TVL
  const tvlNumber = typeof pool.tvl === 'string' ? parseFloat(pool.tvl) : pool.tvl;

  const handleClick = () => {
    console.log(`%c[REKT] 🔍 PoolCard Click: ${pool.token0.symbol}/${pool.token1.symbol}`, 'color: #00FFFF;');
    onClick?.();
  };

  return (
    <article
      className={cn(
        "p-3 cursor-pointer transition-all hover:scale-[1.02] bg-card border-2",
        isSelected ? "border-primary shadow-lg shadow-red-500/30" : "border-border"
      )}
      style={{
        clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)',
      }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`Pool ${pool.token0.symbol}/${pool.token1.symbol}`}
    >
      {/* Header: Pair + League */}
      <header className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-sm text-foreground">
          {pool.token0.symbol}/{pool.token1.symbol}
        </h3>
        <div className="flex items-center gap-1">
          {/* League Badge */}
          <span
            className="px-2 py-0.5 text-[10px] font-bold bg-primary text-background"
            style={{
              clipPath: 'polygon(0 2px, 2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%)',
            }}
          >
            {pool.league}
          </span>
          {/* NFT Badge (L2/L1 only) */}
          {(pool.league === League.L2 || pool.league === League.L1) && (
            <span
              className="text-[10px] font-bold text-cyan-500"
              title="League NFT"
            >
              NFT
            </span>
          )}
        </div>
      </header>

      {/* Status Badge */}
      <span
        className={cn(
          "inline-block px-2 py-0.5 text-[9px] font-bold mb-2 text-background",
          getStatusColorClass(pool.status)
        )}
        role="status"
      >
        {pool.status}
      </span>

      {/* TVL + 24h Change */}
      <div className="flex items-baseline justify-between mt-2">
        <div className="flex items-baseline gap-2">
          <div className="text-sm font-mono font-bold text-primary">
            ${formatCompact(tvlNumber)}
          </div>
          <span className="text-[10px] font-mono opacity-70 text-muted-foreground">
            TVL
          </span>
        </div>
        <div
          className={cn(
            "text-[10px] font-mono font-bold",
            isPositive ? "text-green-500" : "text-red-500"
          )}
        >
          {isPositive ? '+' : ''}{change24h}%
        </div>
      </div>

      {/* Proximity to REKT Bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[9px] font-mono uppercase text-muted-foreground">
            Proximity
          </span>
          <span
            className={cn("text-[10px] font-mono font-bold", getProximityColorClass(pool.proximity))}
          >
            {pool.proximity}%
          </span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden bg-muted">
          <div
            className={cn("h-full transition-all duration-300", getProximityBgClass(pool.proximity))}
            style={{ width: `${pool.proximity}%` }}
          />
        </div>
      </div>

      {/* Rank (if ACTIVE) - mock data */}
      {pool.status === 'ACTIVE' && (
        <div className="flex items-center justify-between mt-3">
          <div className="text-xs text-muted-foreground">
            Rank:{' '}
            <span
              className={cn("font-mono font-bold", getRankColorClass(1, 10))}
            >
              #1
            </span>
            <span className="text-muted-foreground">
              /10
            </span>
          </div>
          <div className="text-[10px] font-mono text-muted-foreground">
            Fee: 0.30%
          </div>
        </div>
      )}

      {/* Pending Countdown */}
      {pool.status === 'PENDING' && (
        <div className="text-xs mt-2 font-mono text-yellow-500">
          [PENDING] 4d 12h remaining
        </div>
      )}

      {/* Mini Sparkline - TVL Trend (mock data) */}
      <div className="h-6 mt-3">
        <svg width="100%" height="24" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
          {/* Area fill */}
          <defs>
            <linearGradient id={`gradient-${pool.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={getProximitySVGColor(pool.proximity)} stopOpacity={0.3} />
              <stop offset="100%" stopColor={getProximitySVGColor(pool.proximity)} stopOpacity={0} />
            </linearGradient>
          </defs>
          <path
            d="M 0,16 L 20,12 L 40,14 L 60,8 L 80,11 L 100,6 L 100,24 L 0,24 Z"
            fill={`url(#gradient-${pool.id})`}
          />
          {/* Line */}
          <polyline
            points="0,16 20,12 40,14 60,8 80,11 100,6"
            fill="none"
            stroke={getProximitySVGColor(pool.proximity)}
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </article>
  );
};
