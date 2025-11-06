"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface ProximityIndicatorProps {
  proximity: number; // 0-100
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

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

const getProximityShadowColor = (proximity: number): string => {
  if (proximity > 80) return 'rgba(239, 68, 68, 0.5)'; // red-500 with opacity
  if (proximity > 50) return 'rgba(234, 179, 8, 0.5)'; // yellow-500 with opacity
  return 'rgba(34, 197, 94, 0.5)'; // green-500 with opacity
};

const getProximityLevel = (proximity: number): string => {
  if (proximity > 90) return 'CRITICAL';
  if (proximity > 80) return 'DANGER';
  if (proximity > 50) return 'WARNING';
  if (proximity > 30) return 'CAUTION';
  return 'SAFE';
};

export const ProximityIndicator: React.FC<ProximityIndicatorProps> = ({
  proximity,
  className = '',
  showLabel = true,
  size = 'md',
}) => {
  const level = getProximityLevel(proximity);

  return (
    <div className={cn("space-y-2", className)} role="meter" aria-valuenow={proximity} aria-valuemin={0} aria-valuemax={100} aria-label="Proximity to REKT">
      {/* Label and Value */}
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-mono uppercase text-muted-foreground">
            Proximity to REKT
          </span>
          <span
            className={cn(
              "text-[10px] font-mono font-bold",
              getProximityColorClass(proximity)
            )}
          >
            {proximity}% [{level}]
          </span>
        </div>
      )}

      {/* Progress Bar */}
      <div className={cn("relative rounded-full overflow-hidden bg-muted", size === 'sm' ? 'h-1' : 'h-2')}>
        <div
          className={cn(
            "absolute h-full transition-all duration-300",
            getProximityBgClass(proximity)
          )}
          style={{
            width: `${proximity}%`,
            boxShadow: `0 0 8px ${getProximityShadowColor(proximity)}`,
          }}
        />

        {/* Warning zone markers */}
        <div
          className="absolute h-full w-px bg-foreground/20 left-1/2"
          aria-hidden="true"
        />
        <div
          className="absolute h-full w-px bg-foreground/30"
          style={{ left: '80%' }}
          aria-hidden="true"
        />
      </div>

      {/* Zone labels */}
      {showLabel && (
        <div className="flex justify-between text-[8px] font-mono text-muted-foreground" aria-hidden="true">
          <span>SAFE</span>
          <span>WARNING</span>
          <span>DANGER</span>
        </div>
      )}
    </div>
  );
};
