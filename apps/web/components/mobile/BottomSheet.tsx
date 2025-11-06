"use client";

import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

/**
 * BottomSheet - Mobile bottom sheet with drag-to-dismiss
 */
export const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  children,
  title,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [currentY, setCurrentY] = useState(0);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartY(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaY = e.touches[0].clientY - startY;
    if (deltaY > 0) {
      // Only allow dragging down
      setCurrentY(deltaY);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    if (currentY > 150) {
      // Threshold to close
      onClose();
    }
    setCurrentY(0);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 lg:hidden"
        style={{ opacity: isOpen ? 1 : 0 }}
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />

      {/* Bottom Sheet */}
      <aside
        ref={sheetRef}
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl transition-transform duration-300 lg:hidden",
          "bg-background border-t-2 border-primary"
        )}
        style={{
          transform: `translateY(${isDragging ? currentY : 0}px)`,
          maxHeight: '85vh',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Bottom sheet"}
      >
        {/* Drag Handle */}
        <div className="flex items-center justify-center py-3" aria-hidden="true">
          <div className="w-12 h-1 rounded-full bg-border" />
        </div>

        {/* Header */}
        {title && (
          <header className="px-4 py-3 border-b border-border flex items-center justify-between">
            <h2 className="text-base font-mono font-bold uppercase tracking-wider text-primary">
              {title}
            </h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded transition-all hover:scale-110 bg-primary text-background"
              aria-label="Close bottom sheet"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>
        )}

        {/* Content */}
        <div className="overflow-y-auto px-4 py-4" style={{ maxHeight: 'calc(85vh - 120px)' }}>
          {children}
        </div>
      </aside>
    </>
  );
};
