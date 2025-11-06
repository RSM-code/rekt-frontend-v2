"use client";

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VolumeMetricsProps {
  poolsCount?: number;
}

/**
 * VolumeMetrics - Trading volume metrics across all pools
 */
export const VolumeMetrics: React.FC<VolumeMetricsProps> = ({ poolsCount = 12 }) => {
  // Mock 7-day volume data
  const generateVolumeData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day, index) => ({
      day,
      volume: 1500000 + Math.random() * 1000000 + (index * 100000),
      buyVolume: 800000 + Math.random() * 500000,
      sellVolume: 700000 + Math.random() * 500000,
    }));
  };

  const data = generateVolumeData();
  const totalVolume24h = data[data.length - 1].volume;
  const totalVolume7d = data.reduce((sum, d) => sum + d.volume, 0);
  const avgDailyVolume = totalVolume7d / 7;
  const volumeChange = ((data[6].volume - data[5].volume) / data[5].volume) * 100;
  const isPositive = volumeChange > 0;

  const MetricCard = ({ icon: Icon, label, value, subValue, trend }: {
    icon: React.ElementType;
    label: string;
    value: string;
    subValue?: string;
    trend?: 'up' | 'down';
  }) => (
    <div className="p-3 rounded border border-primary bg-card">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
        <span className="text-xs font-mono uppercase text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-base font-mono font-bold text-foreground">
            {value}
          </div>
          {subValue && (
            <div className="text-xs font-mono mt-1 text-muted-foreground">
              {subValue}
            </div>
          )}
        </div>
        {trend && (
          <div className="flex items-center gap-1" aria-hidden="true">
            {trend === 'up' ? (
              <TrendingUp className="w-4 h-4 text-green-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
          </div>
        )}
      </div>
    </div>
  );

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="px-3 py-2 rounded border border-primary bg-background">
          <div className="text-xs font-mono text-muted-foreground">
            {payload[0].payload.day}
          </div>
          <div className="text-sm font-mono font-bold text-primary">
            ${(payload[0].value / 1000000).toFixed(2)}M
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4">
      {/* Summary Card */}
      <section className="p-4 rounded border border-primary bg-card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-mono uppercase text-muted-foreground">
            24h Volume
          </h3>
          <div
            className={cn(
              "text-xs font-mono flex items-center gap-1",
              isPositive ? "text-green-500" : "text-red-500"
            )}
          >
            {isPositive ? <TrendingUp className="w-3 h-3" aria-hidden="true" /> : <TrendingDown className="w-3 h-3" aria-hidden="true" />}
            {isPositive ? '+' : ''}{volumeChange.toFixed(1)}%
          </div>
        </div>
        <div className="text-2xl font-mono font-bold text-primary">
          ${(totalVolume24h / 1000000).toFixed(2)}M
        </div>
        <div className="text-xs font-mono mt-1 text-muted-foreground">
          Across {poolsCount} active pools
        </div>
      </section>

      {/* 7-Day Chart */}
      <section>
        <h3 className="text-sm font-mono uppercase mb-3 text-muted-foreground">
          7-Day Volume Trend
        </h3>
        <div style={{ height: '180px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis
                dataKey="day"
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                axisLine={{ stroke: 'hsl(var(--primary))', strokeOpacity: 0.2 }}
              />
              <YAxis
                tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                axisLine={{ stroke: 'hsl(var(--primary))', strokeOpacity: 0.2 }}
                width={50}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="volume" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index === data.length - 1 ? 'hsl(var(--primary))' : 'hsl(var(--secondary))'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard
          icon={DollarSign}
          label="7D Volume"
          value={`$${(totalVolume7d / 1000000).toFixed(1)}M`}
          trend="up"
        />
        <MetricCard
          icon={Activity}
          label="Avg Daily"
          value={`$${(avgDailyVolume / 1000000).toFixed(1)}M`}
        />
        <MetricCard
          icon={TrendingUp}
          label="Buy Volume"
          value={`$${(data[6].buyVolume / 1000000).toFixed(1)}M`}
          subValue={`${((data[6].buyVolume / data[6].volume) * 100).toFixed(0)}% of total`}
        />
        <MetricCard
          icon={TrendingDown}
          label="Sell Volume"
          value={`$${(data[6].sellVolume / 1000000).toFixed(1)}M`}
          subValue={`${((data[6].sellVolume / data[6].volume) * 100).toFixed(0)}% of total`}
        />
      </div>

      {/* Volume Ratio Indicator */}
      <section className="p-3 rounded border border-primary bg-card">
        <h3 className="text-xs font-mono uppercase mb-2 text-muted-foreground">
          Buy/Sell Ratio
        </h3>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-green-500 to-red-500"
              aria-hidden="true"
            />
          </div>
          <div className="text-sm font-mono font-bold text-foreground">
            {(data[6].buyVolume / data[6].sellVolume).toFixed(2)}:1
          </div>
        </div>
      </section>
    </div>
  );
};
