/**
 * Pool Service - API client for pools
 *
 * Handles REST and gRPC calls to fetch pool data.
 */

import type { Pool, ApiResponse, PaginatedResponse } from '@rekt/types';

// Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1317';
const GRPC_BASE_URL = process.env.NEXT_PUBLIC_GRPC_URL || 'http://localhost:9090';

/**
 * Fetch all pools (REST)
 */
export async function fetchPools(): Promise<Pool[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/rekt/pools`);

    if (!response.ok) {
      throw new Error(`Failed to fetch pools: ${response.statusText}`);
    }

    const data: ApiResponse<PaginatedResponse<Pool>> = await response.json();
    return data.data.items;
  } catch (error) {
    console.error('[PoolService] fetchPools error:', error);
    throw error;
  }
}

/**
 * Fetch single pool by ID (REST)
 */
export async function fetchPool(poolId: string): Promise<Pool> {
  try {
    const response = await fetch(`${API_BASE_URL}/rekt/pools/${poolId}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch pool ${poolId}: ${response.statusText}`);
    }

    const data: ApiResponse<Pool> = await response.json();
    return data.data;
  } catch (error) {
    console.error(`[PoolService] fetchPool(${poolId}) error:`, error);
    throw error;
  }
}

/**
 * Subscribe to pool updates (WebSocket)
 */
export function subscribeToPoolUpdates(
  onUpdate: (pool: Pool) => void,
  onError?: (error: Error) => void
): () => void {
  const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8546';
  const ws = new WebSocket(WS_URL);

  ws.onopen = () => {
    console.log('[PoolService] WebSocket connected');
    // Subscribe to pool updates
    ws.send(JSON.stringify({ type: 'subscribe', channel: 'pools' }));
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.type === 'POOL_UPDATED') {
        onUpdate(data.payload as Pool);
      }
    } catch (error) {
      console.error('[PoolService] WebSocket message error:', error);
      onError?.(error as Error);
    }
  };

  ws.onerror = (event) => {
    console.error('[PoolService] WebSocket error:', event);
    onError?.(new Error('WebSocket error'));
  };

  ws.onclose = () => {
    console.log('[PoolService] WebSocket disconnected');
  };

  // Cleanup function
  return () => {
    ws.close();
  };
}
