"use client";

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check initial theme
    const htmlElement = document.documentElement;
    setIsDark(htmlElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const htmlElement = document.documentElement;

    if (isDark) {
      htmlElement.classList.remove('dark');
      htmlElement.classList.add('light');
    } else {
      htmlElement.classList.remove('light');
      htmlElement.classList.add('dark');
    }

    setIsDark(!isDark);

    console.log('%c[REKT] 🌓 Theme Toggle', 'color: #FFD60A; font-weight: bold;', {
      action: 'theme_toggle',
      theme: !isDark ? 'dark' : 'light',
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded bg-card border border-primary text-foreground transition-all hover:scale-105"
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-yellow-500" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-primary" aria-hidden="true" />
      )}
    </button>
  );
}
