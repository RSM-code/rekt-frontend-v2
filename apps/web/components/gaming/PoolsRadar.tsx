"use client";

import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { Pool } from '@rekt/types';

interface PoolsRadarProps {
  pools: Pool[];
  onPoolClick?: (pool: Pool) => void;
  width?: number;
  height?: number;
}

/**
 * PoolsRadar - Scatter plot visualization of pools by rank vs proximity
 */
export const PoolsRadar: React.FC<PoolsRadarProps> = ({
  pools,
  onPoolClick,
  width = 600,
  height = 400,
}) => {
  // Transform pools data for Recharts
  const data = pools.map((pool, index) => ({
    rank: index + 1,
    proximity: pool.proximity,
    tvl: parseFloat(pool.tvl),
    poolId: pool.id,
    pool: pool,
  }));

  // Color function based on proximity
  const getColor = (proximity: number) => {
    if (proximity > 80) return '#ef4444'; // red-500
    if (proximity > 50) return '#eab308'; // yellow-500
    return '#22c55e'; // green-500
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-lg p-3 text-xs space-y-1 border border-primary bg-card">
          <div className="font-mono font-bold text-primary">
            Pool #{data.poolId.slice(-4)}
          </div>
          <div className="font-mono text-foreground">Rank: {data.rank}/{pools.length}</div>
          <div className="font-mono text-foreground">Proximity: {data.proximity}%</div>
          <div className="font-mono text-foreground">TVL: ${(data.tvl / 1000).toFixed(1)}k</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full relative" style={{ height: `${height}px` }}>
      <ResponsiveContainer width="100%" height={height}>
        <ScatterChart
          margin={{ top: 20, right: 60, bottom: 60, left: 60 }}
          className="bg-card"
        >
          <XAxis
            type="number"
            dataKey="rank"
            name="Rank"
            domain={[0, pools.length + 1]}
            stroke="hsl(var(--muted-foreground))"
            label={{
              value: 'Pool Rank (Lower = Better)',
              position: 'insideBottom',
              offset: -40,
              style: { fill: 'hsl(var(--muted-foreground))', fontSize: 12 },
            }}
          />
          <YAxis
            type="number"
            dataKey="proximity"
            name="Proximity"
            domain={[0, 100]}
            stroke="hsl(var(--muted-foreground))"
            label={{
              value: 'Proximity to REKT (%)',
              angle: -90,
              position: 'insideLeft',
              style: { fill: 'hsl(var(--muted-foreground))', fontSize: 12 },
            }}
          />
          <ZAxis type="number" dataKey="tvl" range={[100, 400]} />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ strokeDasharray: '3 3', stroke: 'hsl(var(--primary))' }}
          />
          <Scatter
            data={data}
            onClick={(data) => onPoolClick?.(data.pool)}
            className="cursor-pointer"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.proximity)} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>

      {/* Legend */}
      <aside
        className="absolute bottom-4 right-4 rounded-lg p-3 text-xs space-y-1 border border-primary bg-card"
        aria-label="Risk level legend"
      >
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" aria-hidden="true" />
          <span className="font-mono text-foreground">Low Risk (&lt;50%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500" aria-hidden="true" />
          <span className="font-mono text-foreground">Medium Risk (50-80%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" aria-hidden="true" />
          <span className="font-mono text-foreground">High Risk (&gt;80%)</span>
        </div>
      </aside>
    </div>
  );
};
