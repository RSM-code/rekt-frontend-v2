/**
 * @rekt/types - Shared TypeScript types
 *
 * Central type definitions for REKT Protocol frontend applications.
 * These types are shared between Web (Next.js) and Mobile (React Native).
 */

// ============================================================================
// Pool Types
// ============================================================================

export enum PoolStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  RECOVERING = 'RECOVERING',
  PROBATION = 'PROBATION',
  ZOMBIE = 'ZOMBIE',
  REKT = 'REKT',
  EXTINCT = 'EXTINCT',
}

export enum League {
  L3 = 'L3', // 2k-20k USDC
  L2 = 'L2', // 20k-200k USDC
  L1 = 'L1', // 200k-2M USDC
}

export interface Pool {
  id: string;
  pairAddress: string;
  token0: Token;
  token1: Token;
  tvl: string; // Decimal string
  volume24h: string;
  proximity: number; // 0-1
  status: PoolStatus;
  league: League;
  createdAt: string; // ISO timestamp
  lastRektAt?: string;
  lastPurgeAt?: string;
}

export interface Token {
  denom: string;
  symbol: string;
  decimals: number;
  logoUrl?: string;
}

// ============================================================================
// Dashboard Types
// ============================================================================

export type QuadrantKey = 'proximity' | 'volume' | 'liquidity' | 'risk';

export interface QuadrantConfig {
  id: QuadrantKey;
  title: string;
  reducedContent: React.ReactNode;
  activeContent: React.ReactNode;
  defaultExpanded?: boolean;
}

export type ExpandedState = Partial<Record<QuadrantKey, boolean>>;

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  data: T;
  error?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
}

// ============================================================================
// WebSocket Event Types
// ============================================================================

export enum WSEventType {
  POOL_UPDATED = 'POOL_UPDATED',
  POOL_REKT = 'POOL_REKT',
  PURGE_EXECUTED = 'PURGE_EXECUTED',
  TVL_CHANGED = 'TVL_CHANGED',
}

export interface WSEvent<T = unknown> {
  type: WSEventType;
  data: T;
  timestamp: string;
}
