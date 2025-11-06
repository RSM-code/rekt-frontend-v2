"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  text?: string;
}

/**
 * LoadingSpinner - Animated loading indicator
 *
 * Usage:
 * <LoadingSpinner size="md" text="Loading pools..." />
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  className,
  text,
}) => {
  const sizeMap = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const spinnerSize = sizeMap[size];

  return (
    <div className="flex flex-col items-center justify-center gap-3" role="status" aria-live="polite">
      {/* Animated spinner */}
      <div
        className={cn(
          spinnerSize,
          "rounded-full border-3 border-primary/30 border-t-primary animate-spin",
          className
        )}
        aria-hidden="true"
      />

      {/* Optional text */}
      {text && (
        <div className="text-sm font-mono text-muted-foreground opacity-0 animate-fade-in [animation-delay:0.2s] [animation-fill-mode:forwards]">
          {text}
        </div>
      )}
      <span className="sr-only">{text || 'Loading...'}</span>
    </div>
  );
};

/**
 * Inline spinner for buttons
 */
export const ButtonSpinner: React.FC<{ size?: number; className?: string }> = ({ size = 16, className }) => {
  return (
    <div
      className={cn("inline-block rounded-full border-2 border-current border-t-transparent animate-spin", className)}
      style={{
        width: size,
        height: size,
      }}
      role="status"
      aria-label="Loading"
    />
  );
};

/**
 * Skeleton loader for content
 */
export const Skeleton: React.FC<{
  width?: string | number;
  height?: string | number;
  className?: string;
}> = ({ width = '100%', height = '20px', className = '' }) => {
  return (
    <div
      className={cn("rounded animate-pulse bg-card", className)}
      style={{
        width,
        height,
      }}
      aria-hidden="true"
    />
  );
};
