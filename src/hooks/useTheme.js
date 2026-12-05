import { useState, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';

const isTheme = (value) => value === 'light' || value === 'dark';

function syncThemeMeta(theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#1A1A2E' : '#FAF7F2');
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const stored = localStorage.getItem('theme');
      if (isTheme(stored)) return stored;
    } catch {
      // localStorage unavailable (e.g. blocked storage) — fall through
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    syncThemeMeta(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // best effort — theme just won't persist
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'light' ? 'dark' : 'light';
    const supportsViewTransition =
      typeof document.startViewTransition === 'function' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (!supportsViewTransition) {
      setTheme(next);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => {
        setTheme(next);
      });
      document.documentElement.setAttribute('data-theme', next);
      syncThemeMeta(next);
    });
  }, [theme]);

  return { theme, toggleTheme };
}
