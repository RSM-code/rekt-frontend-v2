"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface UpdatedTimestampProps {
  /** Timestamp in milliseconds */
  timestamp?: number;
  /** Show live indicator when < 5s */
  showLiveIndicator?: boolean;
}

export const UpdatedTimestamp: React.FC<UpdatedTimestampProps> = ({
  timestamp = Date.now(),
  showLiveIndicator = true,
}) => {
  const [timeAgo, setTimeAgo] = useState('');
  const [isLive, setIsLive] = useState(false);
  const [diffSeconds, setDiffSeconds] = useState(0);

  useEffect(() => {
    const updateTimeAgo = () => {
      const now = Date.now();
      const diff = Math.floor((now - timestamp) / 1000);
      setDiffSeconds(diff);

      setIsLive(diff < 5);

      if (diff < 5) {
        setTimeAgo('Live');
      } else if (diff < 60) {
        setTimeAgo(`${diff}s ago`);
      } else if (diff < 3600) {
        const minutes = Math.floor(diff / 60);
        setTimeAgo(`${minutes}m ago`);
      } else {
        const hours = Math.floor(diff / 3600);
        setTimeAgo(`${hours}h ago`);
      }
    };

    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 1000);

    return () => clearInterval(interval);
  }, [timestamp]);

  return (
    <div className="flex items-center gap-1">
      {isLive && showLiveIndicator && (
        <div
          className="w-1.5 h-1.5 rounded-full animate-pulse bg-green-500"
          aria-hidden="true"
        />
      )}
      <span
        className={cn(
          "text-[9px] font-mono",
          isLive && showLiveIndicator && "text-green-500",
          !isLive && diffSeconds > 30 && "text-muted-foreground",
          !isLive && diffSeconds <= 30 && "text-green-500"
        )}
      >
        {timeAgo}
      </span>
    </div>
  );
};
