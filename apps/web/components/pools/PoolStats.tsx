"use client";

import React from 'react';
import type { Pool } from '@rekt/types';
import { TrendingUp, TrendingDown, Activity, DollarSign, Percent, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PoolStatsProps {
  pool: Pool;
}

/**
 * PoolStats - Detailed stats for pool drawer
 */
export const PoolStats: React.FC<PoolStatsProps> = ({ pool }) => {
  // Mock additional stats - in real app these would come from API
  const stats = {
    volume24h: parseInt(pool.tvl) * 0.15,
    volume7d: parseInt(pool.tvl) * 0.8,
    fees24h: parseInt(pool.tvl) * 0.0005,
    fees7d: parseInt(pool.tvl) * 0.003,
    apy: 12.5 + Math.random() * 25,
    liquidity: parseInt(pool.tvl),
    priceChange24h: (Math.random() - 0.5) * 10,
    transactions24h: Math.floor(Math.random() * 500) + 100,
    holders: Math.floor(Math.random() * 1000) + 50,
    age: Math.floor(Math.random() * 180) + 30, // days
  };

  const StatCard = ({ icon: Icon, label, value, change, trend }: {
    icon: React.ElementType;
    label: string;
    value: string;
    change?: string;
    trend?: 'up' | 'down';
  }) => (
    <div className="p-4 rounded border border-primary bg-card">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
        <span className="text-xs font-mono uppercase text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-lg font-mono font-bold text-foreground">
          {value}
        </span>
        {change && (
          <span
            className={cn(
              "text-xs font-mono flex items-center gap-1",
              trend === 'up' ? "text-green-500" : "text-yellow-500"
            )}
          >
            {trend === 'up' ? (
              <TrendingUp className="w-3 h-3" aria-hidden="true" />
            ) : (
              <TrendingDown className="w-3 h-3" aria-hidden="true" />
            )}
            {change}
          </span>
        )}
      </div>
    </div>
  );

  const getProximityColorClass = (proximity: number): string => {
    if (proximity > 80) return 'text-red-500';
    if (proximity > 50) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <section className="space-y-4">
      <h3 className="text-sm font-mono uppercase text-muted-foreground">
        Pool Metrics
      </h3>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          icon={DollarSign}
          label="Volume 24h"
          value={`$${stats.volume24h.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          change="+5.2%"
          trend="up"
        />
        <StatCard
          icon={DollarSign}
          label="Volume 7d"
          value={`$${stats.volume7d.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          change="+12.8%"
          trend="up"
        />
        <StatCard
          icon={Percent}
          label="Fees 24h"
          value={`$${stats.fees24h.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
        />
        <StatCard
          icon={Percent}
          label="APY"
          value={`${stats.apy.toFixed(1)}%`}
        />
        <StatCard
          icon={Activity}
          label="Transactions"
          value={stats.transactions24h.toString()}
          change="+8.3%"
          trend="up"
        />
        <StatCard
          icon={Clock}
          label="Pool Age"
          value={`${stats.age} days`}
        />
      </div>

      {/* Additional Info */}
      <div className="mt-4 p-4 rounded border border-primary bg-card">
        <h4 className="text-xs font-mono uppercase mb-3 text-muted-foreground">
          Pool Information
        </h4>
        <dl className="space-y-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <dt className="text-muted-foreground">Status</dt>
            <dd className="text-foreground">{pool.status}</dd>
          </div>
          <div className="flex justify-between items-center text-xs font-mono">
            <dt className="text-muted-foreground">League</dt>
            <dd className="text-foreground">L{pool.league}</dd>
          </div>
          <div className="flex justify-between items-center text-xs font-mono">
            <dt className="text-muted-foreground">Dynamic Fee</dt>
            <dd className="text-foreground">{pool.dynamicFee}%</dd>
          </div>
          <div className="flex justify-between items-center text-xs font-mono">
            <dt className="text-muted-foreground">Proximity to REKT</dt>
            <dd className={cn("font-bold", getProximityColorClass(pool.proximity))}>
              {pool.proximity}%
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
