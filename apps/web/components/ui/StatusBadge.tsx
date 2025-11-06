"use client";

import React from 'react';
import type { PoolStatus } from '@rekt/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: PoolStatus;
  className?: string;
}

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
    case 'ZOMBIE':
      return 'bg-muted';
    default:
      return 'bg-blue-500';
  }
};

const getStatusLabel = (status: PoolStatus): string => {
  switch (status) {
    case 'ACTIVE':
      return 'ACTIVE';
    case 'PENDING':
      return 'PENDING';
    case 'PROBATION':
      return 'PROBATION';
    case 'RECOVERING':
      return 'RECOVERING';
    case 'REKT':
      return 'REKT';
    case 'EXTINCT':
      return 'EXTINCT';
    case 'ZOMBIE':
      return 'ZOMBIE';
    default:
      return status;
  }
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 text-[9px] font-bold font-mono uppercase text-background",
        getStatusColorClass(status),
        className
      )}
      style={{
        clipPath: 'polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px)',
      }}
      role="status"
      aria-label={`Pool status: ${getStatusLabel(status)}`}
    >
      {getStatusLabel(status)}
    </span>
  );
};
