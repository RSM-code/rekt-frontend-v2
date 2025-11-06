"use client";

import React from 'react';
import type { Pool } from '@rekt/types';
import { User, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PositionsListProps {
  pool: Pool;
}

interface LPPosition {
  address: string;
  amount: number;
  share: number;
  entryDate: Date;
  pnl: number;
  pnlPercent: number;
}

/**
 * PositionsList - Top LP positions in the pool
 */
export const PositionsList: React.FC<PositionsListProps> = ({ pool }) => {
  // Mock LP positions - in real app this would come from API
  const generateMockPositions = (): LPPosition[] => {
    const totalTVL = parseInt(pool.tvl);
    const positions: LPPosition[] = [];

    // Generate 5-8 mock positions
    const numPositions = 5 + Math.floor(Math.random() * 4);
    let remainingShare = 100;

    for (let i = 0; i < numPositions; i++) {
      const share = i === numPositions - 1
        ? remainingShare
        : Math.random() * (remainingShare / (numPositions - i));

      const amount = (totalTVL * share) / 100;
      const daysAgo = Math.floor(Math.random() * 90) + 1;
      const pnlPercent = (Math.random() - 0.3) * 30; // -9% to +21%
      const pnl = amount * (pnlPercent / 100);

      positions.push({
        address: `rekt1${Math.random().toString(36).substring(2, 10)}...${Math.random().toString(36).substring(2, 6)}`,
        amount: Math.round(amount),
        share: share,
        entryDate: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
        pnl,
        pnlPercent,
      });

      remainingShare -= share;
    }

    return positions.sort((a, b) => b.amount - a.amount);
  };

  const positions = generateMockPositions();

  const PositionCard = ({ position, rank }: { position: LPPosition; rank: number }) => {
    const isProfit = position.pnl >= 0;
    const daysHeld = Math.floor((Date.now() - position.entryDate.getTime()) / (1000 * 60 * 60 * 24));

    return (
      <article
        className={cn(
          "p-4 rounded border bg-card",
          rank <= 3 ? "border-primary border-2" : "border-primary"
        )}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-xs",
                rank <= 3 ? "bg-primary text-background" : "bg-muted text-muted-foreground"
              )}
            >
              #{rank}
            </div>
            <div>
              <div className="text-xs font-mono text-foreground">
                {position.address}
              </div>
              <div className="text-xs font-mono flex items-center gap-1 mt-1 text-muted-foreground">
                <Calendar className="w-3 h-3" aria-hidden="true" />
                {daysHeld} days
              </div>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3">
          {/* Amount */}
          <div>
            <dt className="text-xs font-mono uppercase text-muted-foreground">
              Amount
            </dt>
            <dd className="text-sm font-mono font-bold text-foreground">
              ${position.amount.toLocaleString()}
            </dd>
          </div>

          {/* Share */}
          <div>
            <dt className="text-xs font-mono uppercase text-muted-foreground">
              Pool Share
            </dt>
            <dd className="text-sm font-mono font-bold text-foreground">
              {position.share.toFixed(2)}%
            </dd>
          </div>

          {/* PnL */}
          <div className="col-span-2">
            <dt className="text-xs font-mono uppercase text-muted-foreground">
              Unrealized P&L
            </dt>
            <dd className="flex items-center gap-2">
              {isProfit ? (
                <TrendingUp className="w-4 h-4 text-green-500" aria-hidden="true" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500" aria-hidden="true" />
              )}
              <span
                className={cn(
                  "text-sm font-mono font-bold",
                  isProfit ? "text-green-500" : "text-red-500"
                )}
              >
                ${Math.abs(position.pnl).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
              <span
                className={cn(
                  "text-xs font-mono",
                  isProfit ? "text-green-500" : "text-red-500"
                )}
              >
                ({isProfit ? '+' : ''}{position.pnlPercent.toFixed(2)}%)
              </span>
            </dd>
          </div>
        </dl>
      </article>
    );
  };

  return (
    <section className="space-y-4">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h3 className="text-sm font-mono uppercase text-muted-foreground">
          Top LP Positions
        </h3>
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <User className="w-4 h-4" aria-hidden="true" />
          {positions.length} positions
        </div>
      </header>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded border border-primary bg-card">
          <div className="text-xs font-mono uppercase text-muted-foreground">
            Top 3 Share
          </div>
          <div className="text-lg font-mono font-bold text-primary">
            {(positions.slice(0, 3).reduce((sum, p) => sum + p.share, 0)).toFixed(1)}%
          </div>
        </div>

        <div className="p-3 rounded border border-primary bg-card">
          <div className="text-xs font-mono uppercase text-muted-foreground">
            Avg. Hold
          </div>
          <div className="text-lg font-mono font-bold text-foreground">
            {Math.floor(
              positions.reduce((sum, p) =>
                sum + (Date.now() - p.entryDate.getTime()) / (1000 * 60 * 60 * 24), 0
              ) / positions.length
            )}d
          </div>
        </div>

        <div className="p-3 rounded border border-primary bg-card">
          <div className="text-xs font-mono uppercase text-muted-foreground">
            Total Value
          </div>
          <div className="text-lg font-mono font-bold text-foreground">
            ${parseInt(pool.tvl).toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </div>
        </div>
      </div>

      {/* Positions List */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {positions.map((position, index) => (
          <PositionCard key={position.address} position={position} rank={index + 1} />
        ))}
      </div>
    </section>
  );
};
