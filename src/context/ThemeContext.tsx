import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ResolvedTheme, ThemeMode } from '../types/portfolio';

const THEME_STORAGE_KEY = 'hra-portfolio-theme';
const GLASS_STORAGE_KEY = 'hra-portfolio-glass';

interface ThemeContextValue {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  glassEnabled: boolean;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setGlassEnabled: (enabled: boolean) => void;
  toggleGlass: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredMode(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark') {
      return raw;
    }
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
  return getSystemTheme();
}

function readStoredGlass(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(GLASS_STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
}

function applyThemeToDocument(mode: ThemeMode, glassEnabled: boolean): void {
  const root = document.documentElement;
  root.setAttribute('data-theme', mode);
  root.setAttribute('data-theme-mode', mode);
  root.setAttribute('data-glass', glassEnabled ? 'on' : 'off');
  root.classList.toggle('dark', mode === 'dark');
  root.style.colorScheme = mode;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(() => readStoredMode());
  const [glassEnabled, setGlassState] = useState<boolean>(() => readStoredGlass());

  useEffect(() => {
    applyThemeToDocument(mode, glassEnabled);
  }, [mode, glassEnabled]);

  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setModeState((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors.
      }
      return next;
    });
  }, []);

  const setGlassEnabled = useCallback((enabled: boolean) => {
    setGlassState(enabled);
    try {
      window.localStorage.setItem(GLASS_STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  const toggleGlass = useCallback(() => {
    setGlassState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(GLASS_STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        // Ignore storage access errors.
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      mode,
      resolvedTheme: mode,
      glassEnabled,
      setMode,
      toggleTheme,
      setGlassEnabled,
      toggleGlass,
    }),
    [mode, glassEnabled, setMode, toggleTheme, setGlassEnabled, toggleGlass],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider.');
  }
  return ctx;
}
