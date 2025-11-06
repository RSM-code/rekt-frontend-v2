"use client";

import React from 'react';
import type { Pool } from '@rekt/types';
import { Swords, Shield, Zap, Target, AlertTriangle, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CombatMetricsProps {
  pool: Pool;
}

type ThreatLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

/**
 * CombatMetrics - REKT Protocol combat-style metrics
 */
export const CombatMetrics: React.FC<CombatMetricsProps> = ({ pool }) => {
  // Calculate combat-style metrics based on pool data
  const metrics = {
    aggressiveness: Math.min(100, pool.proximity * 1.2),
    defense: Math.max(0, 100 - pool.proximity),
    volatility: 30 + Math.random() * 40,
    attackPower: parseFloat(pool.dynamicFee) * 10,
    survivability: pool.proximity < 50 ? 85 : pool.proximity < 80 ? 60 : 35,
    threatLevel: (pool.proximity > 80 ? 'CRITICAL' : pool.proximity > 50 ? 'HIGH' : pool.proximity > 30 ? 'MEDIUM' : 'LOW') as ThreatLevel,
  };

  const getThreatColorClass = (): string => {
    if (metrics.threatLevel === 'CRITICAL') return 'text-red-500 border-red-500';
    if (metrics.threatLevel === 'HIGH') return 'text-yellow-500 border-yellow-500';
    if (metrics.threatLevel === 'MEDIUM') return 'text-yellow-400 border-yellow-400';
    return 'text-green-500 border-green-500';
  };

  const getThreatHexColor = (): string => {
    if (metrics.threatLevel === 'CRITICAL') return '#ef4444'; // red-500
    if (metrics.threatLevel === 'HIGH') return '#eab308'; // yellow-500
    if (metrics.threatLevel === 'MEDIUM') return '#facc15'; // yellow-400
    return '#22c55e'; // green-500
  };

  const MetricBar = ({ label, value, icon: Icon, colorClass, hexColor }: {
    label: string;
    value: number;
    icon: React.ElementType;
    colorClass: string;
    hexColor: string;
  }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={cn("w-4 h-4", colorClass)} aria-hidden="true" />
          <span className="text-xs font-mono uppercase text-muted-foreground">
            {label}
          </span>
        </div>
        <span className="text-sm font-mono font-bold text-foreground">
          {value.toFixed(0)}%
        </span>
      </div>
      <div className="w-full h-2 rounded-full bg-card">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${value}%`,
            backgroundColor: hexColor,
            boxShadow: `0 0 8px ${hexColor}`,
          }}
        />
      </div>
    </div>
  );

  return (
    <section className="space-y-6">
      {/* Threat Level Alert */}
      <div
        className={cn("p-4 rounded border-2", getThreatColorClass())}
        style={{
          backgroundColor: `${getThreatHexColor()}10`,
        }}
      >
        <div className="flex items-center gap-3">
          <AlertTriangle className={cn("w-6 h-6", getThreatColorClass())} aria-hidden="true" />
          <div>
            <div className="text-xs font-mono uppercase text-muted-foreground">
              Threat Level
            </div>
            <div className={cn("text-xl font-mono font-bold", getThreatColorClass())}>
              {metrics.threatLevel}
            </div>
          </div>
        </div>
      </div>

      {/* Combat Stats */}
      <div className="space-y-4">
        <h3 className="text-sm font-mono uppercase text-muted-foreground">
          Combat Analysis
        </h3>

        <MetricBar
          label="Aggressiveness"
          value={metrics.aggressiveness}
          icon={Swords}
          colorClass="text-red-500"
          hexColor="#ef4444"
        />

        <MetricBar
          label="Defense"
          value={metrics.defense}
          icon={Shield}
          colorClass="text-green-500"
          hexColor="#22c55e"
        />

        <MetricBar
          label="Volatility"
          value={metrics.volatility}
          icon={Zap}
          colorClass="text-yellow-500"
          hexColor="#eab308"
        />

        <MetricBar
          label="Attack Power"
          value={metrics.attackPower}
          icon={Target}
          colorClass="text-cyan-500"
          hexColor="#06b6d4"
        />

        <MetricBar
          label="Survivability"
          value={metrics.survivability}
          icon={TrendingUp}
          colorClass="text-green-500"
          hexColor="#22c55e"
        />
      </div>

      {/* REKT Proximity Warning */}
      {pool.proximity > 70 && (
        <div className="p-4 rounded border border-primary bg-card" role="alert">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 text-primary" aria-hidden="true" />
            <div className="space-y-1">
              <div className="text-sm font-mono font-bold text-primary">
                DANGER ZONE
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                Pool is {pool.proximity}% close to REKT event. Consider reducing position or hedging exposure.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tactical Advice */}
      <div className="p-4 rounded border border-cyan-500 bg-card">
        <h4 className="text-xs font-mono uppercase mb-2 text-muted-foreground">
          Tactical Advice
        </h4>
        <div className="text-xs font-mono space-y-2 text-foreground">
          {pool.proximity < 30 && (
            <div>✓ Safe zone - Consider increasing position</div>
          )}
          {pool.proximity >= 30 && pool.proximity < 70 && (
            <div>⚠ Monitor closely - Stay ready to adjust</div>
          )}
          {pool.proximity >= 70 && (
            <div>🚨 High risk - Reduce exposure immediately</div>
          )}
          <div>• Dynamic fee: {pool.dynamicFee}% ({parseFloat(pool.dynamicFee) > 0.5 ? 'High' : 'Normal'})</div>
          <div>• League: L{pool.league} ({pool.league === 1 ? 'Elite' : pool.league === 2 ? 'Mid' : 'Entry'})</div>
        </div>
      </div>
    </section>
  );
};
