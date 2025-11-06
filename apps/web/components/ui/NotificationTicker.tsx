"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'critical';
}

const mockNotifications: Notification[] = [
  { id: '1', message: 'PURGE in 3h 42m', type: 'warning' },
  { id: '2', message: 'Pool ATOM/USDC proximity: 92%', type: 'critical' },
  { id: '3', message: 'League L2: 3 slots available', type: 'info' },
  { id: '4', message: '24h volume: +18.4%', type: 'info' },
  { id: '5', message: 'Whale movement detected', type: 'warning' },
];

export const NotificationTicker: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % mockNotifications.length);
        setIsVisible(true);
      }, 300); // Wait for fade out
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const currentNotification = mockNotifications[currentIndex];

  const getColorClass = (type: Notification['type']) => {
    switch (type) {
      case 'critical':
        return 'text-red-500';
      case 'warning':
        return 'text-yellow-500';
      case 'info':
        return 'text-blue-500';
    }
  };

  return (
    <aside
      className={cn(
        "text-xs font-mono transition-opacity duration-300",
        getColorClass(currentNotification.type),
        isVisible ? "opacity-100" : "opacity-0"
      )}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {currentNotification.message}
    </aside>
  );
};
