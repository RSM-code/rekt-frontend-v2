/**
 * TacticalDashboard - Main tactical interface
 *
 * Desktop: 4 corner panels + central QuadrantZone
 * Mobile: Tab-based navigation with bottom sheet pool details
 *
 * Uses @rekt/ui QuadrantZone for treemap algorithm.
 *
 * Version: 2.0.1-mobile-ready
 * Features: Expand-in-place pool details (NO right drawer), refactored mobile architecture
 */

"use client";

import React, { useState, useEffect } from "react";
import { QuadrantZone } from "@rekt/ui";
import type { QuadrantConfig, Pool, ExpandedState } from "@rekt/types";
import { PoolCardExpanded } from "./pools/PoolCardExpanded";
import { PoolCardMini } from "./pools/PoolCardMini";
import { TacticalRadar } from "./gaming/TacticalRadar";
import { PoolsRadar } from "./gaming/PoolsRadar";
import { VolumeMetrics } from "./metrics/VolumeMetrics";
import { TacticalDashboardMobile } from "./mobile/TacticalDashboardMobile";
import { UpdatedTimestamp } from "./ui/UpdatedTimestamp";
import { mockPools } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const DASHBOARD_VERSION = "2.0.1-mobile-ready";

interface TacticalDashboardProps {
  onPoolClick?: (pool: Pool) => void;
}

export function TacticalDashboard({ onPoolClick }: TacticalDashboardProps) {
  // Selected pool from radar/risk quadrants (shows preview in liquidity)
  const [selectedPool, setSelectedPool] = useState<Pool | null>(null);

  // Expanded pool state (full details in liquidity quadrant)
  const [expandedPoolId, setExpandedPoolId] = useState<string | null>(null);

  // Quadrant expansion state (controlled)
  const [quadrantExpanded, setQuadrantExpanded] = useState<ExpandedState>({
    proximity: false,
    volume: false,
    liquidity: false,
    risk: false,
  });

  // Version stamp on mount
  useEffect(() => {
    console.log(`%c[REKT] 📊 TacticalDashboard ${DASHBOARD_VERSION}`, 'color: #00FFFF; font-weight: bold;');
  }, []);

  // Debug selected pool state
  useEffect(() => {
    if (selectedPool) {
      console.log(`%c[REKT] 🎯 Selected: ${selectedPool.token0.symbol}/${selectedPool.token1.symbol}`, 'color: #FFD60A;');
    }
  }, [selectedPool]);

  // Debug expanded pool state
  useEffect(() => {
    if (expandedPoolId) {
      console.log(`%c[REKT] 📦 Expanded: ${expandedPoolId}`, 'color: #00FF41;');
    }
  }, [expandedPoolId]);

  // Handler to expand pool (from mini preview)
  const handleExpandPool = (pool: Pool) => {
    console.log(`%c[REKT] 📂 Expanding liquidity → ${pool.token0.symbol}/${pool.token1.symbol}`, 'color: #00FF41; font-weight: bold;');
    setExpandedPoolId(pool.id);
    setQuadrantExpanded({
      proximity: false,
      volume: false,
      liquidity: true,  // Expand liquidity to show PoolCardExpanded
      risk: false,
    });
  };

  // Quadrants configuration
  const quadrants: [
    QuadrantConfig,
    QuadrantConfig,
    QuadrantConfig,
    QuadrantConfig
  ] = [
    {
      id: "proximity",
      title: "proximity",
      reducedContent: (
        <div className="space-y-2">
          <div className="flex justify-end mb-1">
            <UpdatedTimestamp />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-xs font-mono font-bold text-green-500">
                {mockPools.filter(p => p.proximity < 50).length}
              </div>
              <div className="text-[9px] font-mono text-muted-foreground">
                Safe
              </div>
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-yellow-500">
                {mockPools.filter(p => p.proximity >= 50 && p.proximity <= 80).length}
              </div>
              <div className="text-[9px] font-mono text-muted-foreground">
                Warning
              </div>
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-primary">
                {mockPools.filter(p => p.proximity > 80).length}
              </div>
              <div className="text-[9px] font-mono text-muted-foreground">
                Danger
              </div>
            </div>
          </div>
          <div className="text-[10px] font-mono text-center text-muted-foreground">
            {mockPools.length} pools tracked
          </div>
        </div>
      ),
      activeContent: (
        <div className="w-full h-full flex items-center justify-center">
          <TacticalRadar
            pools={mockPools}
            width={600}
            height={380}
            onPoolClick={(pool) => {
              console.log(`%c[REKT] 🎯 Radar → ${pool.token0.symbol}/${pool.token1.symbol}`, 'color: #00FF41; font-weight: bold;');
              setSelectedPool(pool);
              onPoolClick?.(pool);
            }}
            onPoolHover={(pool) => {
              // console.log(`%c[REKT] 👁️ Hover: ${pool.token0.symbol}/${pool.token1.symbol}`, 'color: #00FFFF;');
            }}
          />
        </div>
      ),
    },
    {
      id: "volume",
      title: "volume",
      reducedContent: (
        <div className="space-y-2">
          <div className="flex justify-end mb-1">
            <UpdatedTimestamp />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-mono text-muted-foreground">
              24h
            </span>
            <span className="text-sm font-mono font-bold text-primary">
              $2.4M
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-mono text-muted-foreground">
              Change
            </span>
            <span className="text-xs font-mono font-bold text-green-500">
              +12.4%
            </span>
          </div>
          <div className="text-[10px] font-mono text-center pt-1 text-muted-foreground">
            {mockPools.length} active pools
          </div>
        </div>
      ),
      activeContent: (
        <VolumeMetrics poolsCount={mockPools.length} />
      ),
    },
    {
      id: "liquidity",
      title: "liquidity",
      reducedContent: selectedPool ? (
        <div className="space-y-2">
          <div className="flex justify-end">
            <UpdatedTimestamp />
          </div>
          <PoolCardMini
            pool={selectedPool}
            onExpand={() => handleExpandPool(selectedPool)}
          />
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex justify-end">
            <UpdatedTimestamp />
          </div>
          <div className="text-xs font-mono text-muted-foreground">
            Pool details • Select a position
          </div>
        </div>
      ),
      activeContent: expandedPoolId && selectedPool ? (
        <PoolCardExpanded
          pool={selectedPool}
          onCollapse={() => {
            console.log(`%c[REKT] ⬇️ Collapsed: ${selectedPool.token0.symbol}/${selectedPool.token1.symbol}`, 'color: #00FFFF; font-weight: bold;');
            setExpandedPoolId(null);
            setQuadrantExpanded({
              proximity: false,
              volume: false,
              liquidity: false,
              risk: false,
            });
          }}
        />
      ) : (
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-sm font-mono text-muted-foreground">
              No pool selected
            </div>
            <div className="text-xs font-mono mt-2 text-muted-foreground">
              Click on a pool from radar, risk, or positions
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "risk",
      title: "risk",
      reducedContent: (
        <div className="space-y-2">
          <div className="flex justify-end mb-1">
            <UpdatedTimestamp />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-muted-foreground">
                L1
              </span>
              <span className="text-xs font-mono font-bold text-primary">
                {mockPools.filter(p => p.league === 1).length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-muted-foreground">
                L2
              </span>
              <span className="text-xs font-mono font-bold text-primary">
                {mockPools.filter(p => p.league === 2).length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-muted-foreground">
                L3
              </span>
              <span className="text-xs font-mono font-bold text-primary">
                {mockPools.filter(p => p.league === 3).length}
              </span>
            </div>
          </div>
          <div className="text-[10px] font-mono text-center pt-1 text-muted-foreground">
            League distribution
          </div>
        </div>
      ),
      activeContent: (
        <div className="w-full h-full flex items-center justify-center">
          <PoolsRadar
            pools={mockPools}
            width={600}
            height={380}
            onPoolClick={(pool) => {
              console.log(`%c[REKT] 📊 Risk → ${pool.token0.symbol}/${pool.token1.symbol}`, 'color: #FF1E3C; font-weight: bold;');
              setSelectedPool(pool);
              onPoolClick?.(pool);
            }}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      {/* DESKTOP LAYOUT - Hidden on tablets/mobile */}
      <div className="hidden lg:flex bg-background p-2" style={{ height: 'calc(100vh - var(--header-height) - var(--bottom-bar-height))' }}>
        {/* Left Panel */}
        <div className="w-70 flex flex-col gap-3 mr-3">
          <CornerPanel title="radar">
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground">System Status</div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs">Health</span>
                  <span className="text-xs font-medium text-foreground">
                    98.2%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-1" />
              </div>
            </div>
          </CornerPanel>

          <CornerPanel title="positions" className="flex-1 overflow-hidden">
            <div className="h-full overflow-y-auto space-y-3 -mr-2 pr-2">
              {/* Portfolio Summary */}
              <div className="p-3 rounded-lg border border-border bg-card">
                <div className="space-y-2">
                  {/* Total TVL */}
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      Portfolio
                    </span>
                    <span className="text-base font-mono font-bold text-primary">
                      ${(mockPools.slice(0, 6).reduce((sum, p) => sum + (typeof p.tvl === 'string' ? parseFloat(p.tvl) : p.tvl), 0) / 1000).toFixed(1)}k
                    </span>
                  </div>

                  {/* 24h P&L */}
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-muted-foreground">
                      24h P&L
                    </span>
                    <span className="text-xs font-mono font-bold text-green-500">
                      +$124.5
                    </span>
                  </div>

                  {/* Top Performer */}
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-muted-foreground">
                      Top
                    </span>
                    <span className="text-[9px] font-mono font-bold text-green-500">
                      {mockPools[0].token0.symbol}/{mockPools[0].token1.symbol} +8.2%
                    </span>
                  </div>

                  {/* Worst Performer */}
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-muted-foreground">
                      Worst
                    </span>
                    <span className="text-[9px] font-mono font-bold text-primary">
                      {mockPools[2].token0.symbol}/{mockPools[2].token1.symbol} -2.1%
                    </span>
                  </div>
                </div>
              </div>

              {/* Pool List */}
              {mockPools.slice(0, 6).map((pool) => (
                <div
                  key={pool.id}
                  className={cn(
                    "p-2 rounded border cursor-pointer transition-all hover:scale-[1.02]",
                    selectedPool?.id === pool.id
                      ? "bg-card border-primary"
                      : "bg-transparent border-border"
                  )}
                  onClick={() => {
                    setSelectedPool(pool);
                    onPoolClick?.(pool);
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-bold text-foreground">
                      {pool.token0.symbol}/{pool.token1.symbol}
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-primary text-background">
                      L{pool.league}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-muted-foreground">
                      ${typeof pool.tvl === 'string' ? parseFloat(pool.tvl).toLocaleString() : pool.tvl.toLocaleString()}
                    </span>
                    <span
                      className={cn(
                        pool.proximity > 80
                          ? "text-red-500"
                          : pool.proximity > 50
                          ? "text-yellow-500"
                          : "text-green-500"
                      )}
                    >
                      {pool.proximity}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CornerPanel>
        </div>

        {/* Center Grid with QuadrantZone */}
        <div className="flex-1 min-w-0">
          <QuadrantZone
            quadrants={quadrants}
            expandedQuadrants={quadrantExpanded}
            onExpandedChange={setQuadrantExpanded}
            onQuadrantToggle={(id, expanded) =>
              console.log(`%c[REKT] 📐 Quadrant ${id}: ${expanded ? "expanded" : "collapsed"}`, 'color: #00FFFF;')
            }
          />
        </div>

        {/* Right Panel */}
        <div className="w-70 flex flex-col gap-3 ml-3">
          <CornerPanel title="feed">
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="pb-2 border-b border-border/40">
                <div className="font-medium text-foreground text-xs mb-1">
                  Market Alert
                </div>
                <div>Volume spike detected +24%</div>
              </div>
            </div>
          </CornerPanel>

          <CornerPanel title="positions" className="flex-1">
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex justify-between items-center pb-2 border-b border-border/40">
                <span>Long Position</span>
                <span className="text-foreground font-medium">$1.2M</span>
              </div>
            </div>
          </CornerPanel>
        </div>
      </div>

      {/* MOBILE & TABLET LAYOUT - Refactored */}
      <TacticalDashboardMobile
        pools={mockPools}
        selectedPool={selectedPool}
        onPoolSelect={(pool) => {
          setSelectedPool(pool);
          onPoolClick?.(pool);
        }}
      />
    </>
  );
}

/**
 * Corner Panel Component
 */
interface CornerPanelProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

function CornerPanel({ title, children, className = "" }: CornerPanelProps) {
  return (
    <section className={cn("bg-card border border-border/40 rounded-lg p-4", className)}>
      <h2
        className="text-xs font-mono font-bold uppercase tracking-wider mb-4 text-primary dark:[text-shadow:0_0_12px_rgba(255,30,60,0.7)]"
      >
        {title}
      </h2>
      <div className="text-xs text-muted-foreground">{children}</div>
    </section>
  );
}
