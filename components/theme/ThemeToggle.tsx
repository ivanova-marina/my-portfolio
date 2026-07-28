'use client';

import { useTheme } from '@/components/theme/ThemeProvider';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { toggleTheme } = useTheme();

  return (
    <button
      type='button'
      className={className}
      onClick={toggleTheme}
      aria-label='Toggle theme'
    >
      <span>Theme</span>
    </button>
  );
}
