"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface FloatingActionButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
  variant?: 'primary' | 'warning' | 'success';
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon,
  label,
  onClick,
  position = 'bottom-right',
  variant = 'primary',
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'primary':
        return 'bg-red-500 text-white shadow-red-500/40';
      case 'warning':
        return 'bg-yellow-500 text-background shadow-yellow-500/40';
      case 'success':
        return 'bg-green-500 text-background shadow-green-500/40';
    }
  };

  const getPositionClass = () => {
    switch (position) {
      case 'bottom-right':
        return 'right-4 bottom-20';
      case 'bottom-left':
        return 'left-4 bottom-20';
      case 'bottom-center':
        return 'left-1/2 -translate-x-1/2 bottom-20';
    }
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "lg:hidden fixed z-30 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95",
        getPositionClass(),
        getVariantClass()
      )}
      aria-label={label}
    >
      {icon}
    </button>
  );
};
