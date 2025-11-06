/**
 * Pool Store - Zustand state management
 *
 * Manages pools data, filtering, and real-time updates.
 */

import { create } from 'zustand';
import type { Pool, League, PoolStatus } from '@rekt/types';

interface PoolState {
  // Data
  pools: Pool[];
  selectedPool: Pool | null;
  loading: boolean;
  error: string | null;

  // Filters
  filters: {
    league: League | 'ALL';
    status: PoolStatus | 'ALL';
    search: string;
  };

  // Actions
  setPools: (pools: Pool[]) => void;
  setSelectedPool: (pool: Pool | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilter: <K extends keyof PoolState['filters']>(
    key: K,
    value: PoolState['filters'][K]
  ) => void;
  updatePool: (poolId: string, updates: Partial<Pool>) => void;
  reset: () => void;
}

const initialState = {
  pools: [],
  selectedPool: null,
  loading: false,
  error: null,
  filters: {
    league: 'ALL' as const,
    status: 'ALL' as const,
    search: '',
  },
};

export const usePoolStore = create<PoolState>((set) => ({
  ...initialState,

  setPools: (pools) => set({ pools, error: null }),

  setSelectedPool: (selectedPool) => set({ selectedPool }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error, loading: false }),

  setFilter: (key, value) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value,
      },
    })),

  updatePool: (poolId, updates) =>
    set((state) => ({
      pools: state.pools.map((pool) =>
        pool.id === poolId ? { ...pool, ...updates } : pool
      ),
      selectedPool:
        state.selectedPool?.id === poolId
          ? { ...state.selectedPool, ...updates }
          : state.selectedPool,
    })),

  reset: () => set(initialState),
}));

/**
 * Selectors (for performance optimization)
 */
export const selectFilteredPools = (state: PoolState) => {
  let filtered = state.pools;

  // Filter by league
  if (state.filters.league !== 'ALL') {
    filtered = filtered.filter((p) => p.league === state.filters.league);
  }

  // Filter by status
  if (state.filters.status !== 'ALL') {
    filtered = filtered.filter((p) => p.status === state.filters.status);
  }

  // Filter by search
  if (state.filters.search) {
    const search = state.filters.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.token0.symbol.toLowerCase().includes(search) ||
        p.token1.symbol.toLowerCase().includes(search) ||
        p.id.toLowerCase().includes(search)
    );
  }

  return filtered;
};

export const selectPoolById = (poolId: string) => (state: PoolState) =>
  state.pools.find((p) => p.id === poolId);
