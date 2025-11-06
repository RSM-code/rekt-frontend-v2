"use client";

import React, { useState } from 'react';
import {
  LayoutGrid,
  TrendingUp,
  Layers,
  Shield,
  Eye,
  Activity,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type ModeType = 'runner' | 'maker' | 'staker' | 'validator' | 'observer';

interface BottomBarProps {
  activeMode?: ModeType;
  onModeChange?: (mode: ModeType) => void;
}

const modes: Array<{ id: ModeType; label: string; icon: React.ReactNode }> = [
  { id: 'runner', label: 'Runner', icon: <Activity className="w-5 h-5" aria-hidden="true" /> },
  { id: 'maker', label: 'Maker', icon: <Layers className="w-5 h-5" aria-hidden="true" /> },
  { id: 'staker', label: 'Staker', icon: <TrendingUp className="w-5 h-5" aria-hidden="true" /> },
  { id: 'validator', label: 'Validator', icon: <Shield className="w-5 h-5" aria-hidden="true" /> },
  { id: 'observer', label: 'Observer', icon: <Eye className="w-5 h-5" aria-hidden="true" /> },
];

export const BottomBar: React.FC<BottomBarProps> = ({
  activeMode = 'runner',
  onModeChange,
}) => {
  const [selected, setSelected] = useState<ModeType>(activeMode);

  const handleModeClick = (mode: ModeType) => {
    setSelected(mode);
    onModeChange?.(mode);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 h-16 border-t border-border bg-background/95 backdrop-blur-sm"
      role="navigation"
      aria-label="Mode selection"
    >
      <div className="container mx-auto h-full flex items-center justify-around px-2">
        {modes.map((mode) => {
          const isActive = selected === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => handleModeClick(mode.id)}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 py-2 px-3 rounded transition-all group",
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground bg-transparent"
              )}
              aria-label={`Switch to ${mode.label} mode`}
              aria-pressed={isActive}
            >
              <div className={cn(
                "transition-transform group-hover:scale-110",
                isActive && "drop-shadow-[0_0_8px_rgb(239_68_68_/_0.5)]"
              )}>
                {mode.icon}
              </div>
              <span className="text-[10px] font-mono uppercase">
                {mode.label}
              </span>
              {isActive && (
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary shadow-[0_0_8px_rgb(239_68_68_/_0.5)]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
