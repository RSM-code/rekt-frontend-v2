import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format large numbers in compact form (1K, 1M, 1B)
 * @param value - Number to format
 * @returns Formatted string
 */
export function formatCompact(value: number): string {
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(2)}K`;
  }
  return value.toFixed(2);
}

/**
 * Get conditional shadow (returns empty string in light mode to avoid double shadows)
 * @param shadow - CSS shadow string
 * @returns Shadow string or empty string
 */
export function getConditionalShadow(shadow: string): string {
  // In production, check actual theme state
  // For now, always return shadow (dark mode default)
  return shadow;
}
