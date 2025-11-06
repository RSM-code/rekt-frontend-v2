"use client";

import React from 'react';
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

interface MiniTVLChartProps {
  poolId: string;
  height?: number;
}

/**
 * MiniTVLChart - Compact TVL evolution chart for pool drawer
 */
export const MiniTVLChart: React.FC<MiniTVLChartProps> = ({
  poolId,
  height = 200,
}) => {
  // Mock data - in real app this would come from API
  const generateMockData = () => {
    const now = Date.now();
    const data = [];
    for (let i = 30; i >= 0; i--) {
      const timestamp = now - i * 24 * 60 * 60 * 1000; // Last 30 days
      const baseValue = 50000 + Math.random() * 20000;
      const trend = (30 - i) * 500; // Upward trend
      const noise = (Math.random() - 0.5) * 5000;
      data.push({
        time: new Date(timestamp).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric'
        }),
        tvl: Math.round(baseValue + trend + noise),
        timestamp,
      });
    }
    return data;
  };

  const data = generateMockData();

  const formatYAxis = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
    return `$${value}`;
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="px-3 py-2 rounded border border-primary bg-background">
          <div className="text-xs font-mono text-muted-foreground">
            {payload[0].payload.time}
          </div>
          <div className="text-sm font-mono font-bold text-primary">
            TVL: ${payload[0].value.toLocaleString()}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full" style={{ height: `${height}px` }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id={`tvlGradient-${poolId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="time"
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
            tickLine={{ stroke: 'hsl(var(--primary))', strokeOpacity: 0.2 }}
            axisLine={{ stroke: 'hsl(var(--primary))', strokeOpacity: 0.2 }}
            interval="preserveStartEnd"
          />
          <YAxis
            tickFormatter={formatYAxis}
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
            tickLine={{ stroke: 'hsl(var(--primary))', strokeOpacity: 0.2 }}
            axisLine={{ stroke: 'hsl(var(--primary))', strokeOpacity: 0.2 }}
            width={50}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="tvl"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            fill={`url(#tvlGradient-${poolId})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
