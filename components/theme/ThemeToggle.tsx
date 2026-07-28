'use client';

import { useSyncExternalStore } from 'react';

import { useTheme } from '@/components/theme/ThemeProvider';

const emptySubscribe = () => () => {};

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const nextThemeLabel = mounted
    ? theme === 'light'
      ? 'Dark mode'
      : 'Light mode'
    : 'Theme';
  const isDarkTheme = mounted && theme === 'dark';
  const ariaLabel = mounted
    ? `Switch to ${nextThemeLabel.toLowerCase()}`
    : 'Toggle theme';

  return (
    <button
      type='button'
      className={`theme-toggle-control ${className}`}
      onClick={toggleTheme}
      aria-label={ariaLabel}
      aria-pressed={isDarkTheme}
    >
      <span>{nextThemeLabel}</span>
      <span className='theme-toggle-indicator' aria-hidden='true'>
        <span className='theme-toggle-thumb' />
      </span>
    </button>
  );
}
