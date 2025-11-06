"use client";

import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, ResponsiveContainer } from 'recharts';
import type { Pool } from '@rekt/types';
import { cn } from '@/lib/utils';

interface TacticalRadarProps {
  pools: Pool[];
  onPoolClick?: (pool: Pool, x: number, y: number) => void;
  onPoolHover?: (pool: Pool, x: number, y: number) => void;
  onPoolHoverOut?: () => void;
  width?: number;
  height?: number;
}

/**
 * TacticalRadar - Radar chart visualization of pool proximity
 */
export const TacticalRadar: React.FC<TacticalRadarProps> = ({
  pools,
  onPoolClick,
  onPoolHover,
  onPoolHoverOut,
  width = 800,
  height = 600,
}) => {
  // Transform pools for radar chart (circular display)
  // Each pool gets an angle position and proximity value
  const data = pools.slice(0, 8).map((pool, index) => ({
    subject: `P${pool.id.slice(-4)}`,
    proximity: pool.proximity,
    tvl: parseFloat(pool.tvl) / 1000, // TVL in thousands
    pool: pool,
  }));

  // Color based on average proximity
  const avgProximity = pools.reduce((sum, p) => sum + p.proximity, 0) / pools.length;
  const radarColor = avgProximity > 80 ? '#ef4444' : avgProximity > 50 ? '#eab308' : '#22c55e';
  const riskLevel = avgProximity > 80 ? 'HIGH RISK' : avgProximity > 50 ? 'MEDIUM RISK' : 'LOW RISK';
  const riskColorClass = avgProximity > 80 ? 'text-red-500' : avgProximity > 50 ? 'text-yellow-500' : 'text-green-500';

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-lg p-3 text-xs space-y-1 border border-primary bg-card">
          <div className="font-mono font-bold text-primary">
            Pool #{data.subject}
          </div>
          <div className="font-mono text-foreground">Proximity: {data.proximity}%</div>
          <div className="font-mono text-foreground">TVL: ${data.tvl.toFixed(1)}k</div>
        </div>
      );
    }
    return null;
  };

  return (
    <figure className="w-full relative" style={{ height: `${height}px` }}>
      <ResponsiveContainer width="100%" height={height}>
        <RadarChart
          data={data}
          className="bg-card"
          onClick={(e: any) => {
            if (e && e.activePayload && e.activePayload[0]) {
              const pool = e.activePayload[0].payload.pool;
              onPoolClick?.(pool, 0, 0);
              console.log('%c[REKT] 🎯 Pool Selected', 'color: #00FF41; font-weight: bold;', {
                action: 'radar_click',
                poolId: pool.id,
                proximity: pool.proximity,
              });
            }
          }}
        >
          <PolarGrid
            stroke="hsl(var(--primary))"
            strokeOpacity={0.15}
            strokeDasharray="3 3"
          />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
            axisLine={{ stroke: 'hsl(var(--muted-foreground))', strokeOpacity: 0.3 }}
          />
          <Radar
            name="Proximity to REKT"
            dataKey="proximity"
            stroke={radarColor}
            fill={radarColor}
            fillOpacity={0.3}
            strokeWidth={2}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>

      {/* Status indicator */}
      <aside
        className="absolute top-4 right-4 rounded-lg p-3 text-xs space-y-1 border border-primary bg-card"
        aria-label="Tactical overview"
      >
        <h3 className="font-mono font-bold text-foreground">
          Tactical Overview
        </h3>
        <div className="font-mono text-xs text-muted-foreground">
          Pools tracked: {pools.length}
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          Avg proximity: {avgProximity.toFixed(1)}%
        </div>
        <div className="flex items-center gap-2 mt-2">
          <div
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: radarColor }}
            aria-hidden="true"
          />
          <span className={cn("font-mono text-xs", riskColorClass)}>
            {riskLevel}
          </span>
        </div>
      </aside>
    </figure>
  );
};
