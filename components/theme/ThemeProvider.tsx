'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

type Theme = 'light' | 'dark';
type ThemePreference = Theme | 'system';

type ThemeContextValue = {
  theme: Theme;
  preference: ThemePreference;
  toggleTheme: () => void;
};

const STORAGE_KEY = 'portfolio-theme';
const MEDIA_QUERY = '(prefers-color-scheme: dark)';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getStoredThemePreference(): ThemePreference {
  if (typeof window === 'undefined') {
    return 'system';
  }

  const storedTheme = window.localStorage.getItem(STORAGE_KEY);

  return storedTheme === 'light' || storedTheme === 'dark'
    ? storedTheme
    : 'system';
}

function getSystemTheme() {
  return window.matchMedia(MEDIA_QUERY).matches ? 'dark' : 'light';
}

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const theme = document.documentElement.dataset.theme;

    if (theme === 'light' || theme === 'dark') {
      return theme;
    }
  }

  if (typeof window !== 'undefined') {
    return getSystemTheme();
  }

  return 'light';
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;

  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  root.classList.remove('light', 'dark');
  root.classList.add(theme);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [preference, setPreference] = useState<ThemePreference>(
    getStoredThemePreference,
  );

  useEffect(() => {
    if (preference !== 'system') {
      return;
    }

    const mediaQuery = window.matchMedia(MEDIA_QUERY);

    const syncTheme = () => {
      setTheme(mediaQuery.matches ? 'dark' : 'light');
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', syncTheme);

      return () => {
        mediaQuery.removeEventListener('change', syncTheme);
      };
    }

    mediaQuery.addListener(syncTheme);

    return () => {
      mediaQuery.removeListener(syncTheme);
    };
  }, [preference]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setManualTheme = useCallback((nextTheme: Theme) => {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    setTheme(nextTheme);
    setPreference(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setManualTheme(theme === 'dark' ? 'light' : 'dark');
  }, [setManualTheme, theme]);

  const value = useMemo(
    () => ({
      theme,
      preference,
      toggleTheme,
    }),
    [preference, theme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}
