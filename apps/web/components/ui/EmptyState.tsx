"use client";

import React from 'react';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * EmptyState - Display when no data is available
 *
 * Usage:
 * <EmptyState
 *   icon="🏊"
 *   title="No pools found"
 *   description="Try adjusting your filters"
 *   action={{ label: "Reset Filters", onClick: () => {} }}
 * />
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📭',
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in" role="status" aria-live="polite">
      {/* Icon */}
      <div className="text-6xl mb-4 animate-scale-in [animation-delay:0.1s]" aria-hidden="true">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-xl font-mono font-bold mb-2 text-foreground">
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="text-sm max-w-md mb-6 text-muted-foreground">
          {description}
        </p>
      )}

      {/* Action button */}
      {action && (
        <button
          onClick={action.onClick}
          className="px-6 py-2 rounded font-mono bg-primary text-primary-foreground border border-primary transition-all hover:scale-105 active:scale-95"
          aria-label={action.label}
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

/**
 * Specific empty states for common scenarios
 */
export const NoPoolsFound: React.FC<{ onReset?: () => void }> = ({ onReset }) => (
  <EmptyState
    icon="🏊"
    title="No pools found"
    description="Try adjusting your league, risk, or status filters"
    action={onReset ? { label: 'Reset Filters', onClick: onReset } : undefined}
  />
);

export const NoRewards: React.FC = () => (
  <EmptyState
    icon="🎁"
    title="No rewards available"
    description="Add liquidity to pools to start earning REKT rewards"
  />
);

export const NoPositions: React.FC = () => (
  <EmptyState
    icon="💼"
    title="No positions"
    description="You don't have any liquidity positions yet"
  />
);

export const WalletNotConnected: React.FC<{ onConnect: () => void }> = ({ onConnect }) => (
  <EmptyState
    icon="🔗"
    title="Wallet not connected"
    description="Connect your wallet to view your positions and rewards"
    action={{ label: 'Connect Wallet', onClick: onConnect }}
  />
);
