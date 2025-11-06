/**
 * QuadrantZone - Treemap algorithm for expandable quadrants
 *
 * Single expansion mode: Only one quadrant can be expanded at a time.
 * When expanding a quadrant, others automatically collapse.
 *
 * Features:
 * - Dynamic grid sizing based on expanded state
 * - Smooth CSS transitions (300ms)
 * - Radix UI Tooltip integration
 * - shadcn/ui styling
 *
 * @module @rekt/ui
 */

import React, { useMemo, useState } from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { PlusIcon, MinusIcon } from '@radix-ui/react-icons';
import { cn } from '../lib/utils';
import type { QuadrantKey, QuadrantConfig, ExpandedState } from '@rekt/types';

export interface QuadrantZoneProps {
  quadrants: [QuadrantConfig, QuadrantConfig, QuadrantConfig, QuadrantConfig];
  onQuadrantToggle?: (id: string, expanded: boolean) => void;
  className?: string;
  // Controlled mode (optional)
  expandedQuadrants?: ExpandedState;
  onExpandedChange?: (expanded: ExpandedState) => void;
}

export const QuadrantZone: React.FC<QuadrantZoneProps> = ({
  quadrants,
  onQuadrantToggle,
  className,
  expandedQuadrants,
  onExpandedChange,
}) => {
  const [q1, q2, q3, q4] = quadrants;

  // Internal state for uncontrolled mode
  const [internalExpanded, setInternalExpanded] = useState<ExpandedState>({
    [q1.id]: q1.defaultExpanded ?? false,
    [q2.id]: q2.defaultExpanded ?? false,
    [q3.id]: q3.defaultExpanded ?? false,
    [q4.id]: q4.defaultExpanded ?? false,
  });

  // Use controlled state if provided, otherwise use internal state
  const expanded = expandedQuadrants ?? internalExpanded;
  const setExpanded = onExpandedChange ?? setInternalExpanded;

  // Calculate grid columns and rows based on expanded state
  const gridSizes = useMemo(() => {
    const expandedStates = {
      q1: expanded[q1.id],
      q2: expanded[q2.id],
      q3: expanded[q3.id],
      q4: expanded[q4.id],
    };

    // Count expanded in each column and row
    const leftExpanded = expandedStates.q1 || expandedStates.q3;
    const rightExpanded = expandedStates.q2 || expandedStates.q4;
    const topExpanded = expandedStates.q1 || expandedStates.q2;
    const bottomExpanded = expandedStates.q3 || expandedStates.q4;

    // Calculate column widths
    let col1 = 1; // Left column
    let col2 = 1; // Right column
    if (leftExpanded && !rightExpanded) {
      col1 = 2;
      col2 = 1;
    } else if (!leftExpanded && rightExpanded) {
      col1 = 1;
      col2 = 2;
    }

    // Calculate row heights
    let row1 = 1; // Top row
    let row2 = 1; // Bottom row
    if (topExpanded && !bottomExpanded) {
      row1 = 2;
      row2 = 1;
    } else if (!topExpanded && bottomExpanded) {
      row1 = 1;
      row2 = 2;
    }

    return { col1, col2, row1, row2 };
  }, [expanded, q1.id, q2.id, q3.id, q4.id]);

  // Toggle handler - Single expansion mode
  const toggleQuadrant = (id: string) => {
    setExpanded((prev) => {
      const newExpanded = !prev[id];

      // If expanding, collapse all others (single expansion mode)
      if (newExpanded) {
        const newState: ExpandedState = {
          [q1.id]: false,
          [q2.id]: false,
          [q3.id]: false,
          [q4.id]: false,
          [id]: true,
        };
        onQuadrantToggle?.(id, true);
        return newState;
      } else {
        // If collapsing, just collapse this one
        onQuadrantToggle?.(id, false);
        return { ...prev, [id]: false };
      }
    });
  };

  // Grid style with dynamic sizing
  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `${gridSizes.col1}fr ${gridSizes.col2}fr`,
    gridTemplateRows: `${gridSizes.row1}fr ${gridSizes.row2}fr`,
    transition: 'all 0.3s ease-out',
  };

  return (
    <div className={cn('h-full w-full gap-2', className)} style={gridStyle}>
      {/* Top-Left Quadrant (Q1) */}
      <QuadrantPanel
        config={q1}
        expanded={expanded[q1.id] || false}
        onToggle={() => toggleQuadrant(q1.id)}
      />

      {/* Top-Right Quadrant (Q2) */}
      <QuadrantPanel
        config={q2}
        expanded={expanded[q2.id] || false}
        onToggle={() => toggleQuadrant(q2.id)}
      />

      {/* Bottom-Left Quadrant (Q3) */}
      <QuadrantPanel
        config={q3}
        expanded={expanded[q3.id] || false}
        onToggle={() => toggleQuadrant(q3.id)}
      />

      {/* Bottom-Right Quadrant (Q4) */}
      <QuadrantPanel
        config={q4}
        expanded={expanded[q4.id] || false}
        onToggle={() => toggleQuadrant(q4.id)}
      />
    </div>
  );
};

/**
 * Individual quadrant panel with toggle functionality
 */
interface QuadrantPanelProps {
  config: QuadrantConfig;
  expanded: boolean;
  onToggle: () => void;
}

const QuadrantPanel: React.FC<QuadrantPanelProps> = ({
  config,
  expanded,
  onToggle,
}) => {
  return (
    <Tooltip.Provider delayDuration={300}>
      <div
        className={cn(
          'relative overflow-hidden rounded-xl bg-card transition-all duration-300',
          !expanded ? 'cursor-pointer hover:bg-accent/5 shadow-sm' : 'ring-2 ring-primary/10 shadow-md'
        )}
        onClick={expanded ? undefined : onToggle}
      >
        {/* Header with toggle button - Compact */}
        <div className="flex items-center justify-between px-4 py-2">
          <h3
            className={cn(
              'font-mono text-sm uppercase tracking-wider font-bold transition-all',
              expanded && 'dark:[text-shadow:0_0_20px_rgba(255,30,60,0.9)]'
            )}
            style={{
              color: 'var(--accent-primary)',
            }}
          >
            {config.title}
          </h3>

          {/* Toggle button with Radix icons and tooltip */}
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggle();
                }}
                className="p-1.5 rounded-md hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                aria-label={expanded ? 'Collapse' : 'Expand'}
              >
                {expanded ? <MinusIcon className="w-3.5 h-3.5" /> : <PlusIcon className="w-3.5 h-3.5" />}
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                className="px-3 py-1.5 text-xs bg-popover text-popover-foreground rounded-md border border-border shadow-md"
                sideOffset={5}
              >
                {expanded ? 'Collapse' : 'Expand'}
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </div>

        {/* Content area - No separator, tight spacing */}
        <div className="h-full overflow-auto px-4 pb-4">
          {expanded ? config.activeContent : config.reducedContent}
        </div>
      </div>
    </Tooltip.Provider>
  );
};
