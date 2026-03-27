import { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import portfolioData from '../data/portfolio.js';

const ThemeDataContext = createContext(null);
const ThemeSetterContext = createContext(null);

const THEME_COUNT = portfolioData.themeCount;

function selectTheme() {
  const urlParams = new URLSearchParams(window.location.search);
  const urlTheme = urlParams.get('theme');
  if (urlTheme) {
    const parsed = parseInt(urlTheme, 10);
    if (parsed >= 1 && parsed <= THEME_COUNT) return parsed - 1;
  }

  const stored = sessionStorage.getItem('portfolio-theme');
  if (stored !== null) {
    const parsed = parseInt(stored, 10);
    if (parsed >= 0 && parsed < THEME_COUNT) return parsed;
  }

  const random = Math.floor(Math.random() * THEME_COUNT);
  sessionStorage.setItem('portfolio-theme', random);
  return random;
}

export function ThemeProvider({ children }) {
  const [themeIndex, setThemeIndex] = useState(selectTheme);

  const switchTheme = useCallback((newIndex) => {
    const clamped = Math.max(0, Math.min(THEME_COUNT - 1, newIndex));
    sessionStorage.setItem('portfolio-theme', clamped);
    setThemeIndex(clamped);
    const url = new URL(window.location);
    url.searchParams.set('theme', clamped + 1);
    window.history.replaceState({}, '', url);
  }, []);

  useEffect(() => {
    const url = new URL(window.location);
    if (!url.searchParams.has('theme')) {
      url.searchParams.set('theme', themeIndex + 1);
      window.history.replaceState({}, '', url);
    }
  }, [themeIndex]);

  const themeData = useMemo(() => ({
    themeIndex,
    themeNumber: themeIndex + 1,
    data: portfolioData,
  }), [themeIndex]);

  return (
    <ThemeDataContext.Provider value={themeData}>
      <ThemeSetterContext.Provider value={switchTheme}>
        {children}
      </ThemeSetterContext.Provider>
    </ThemeDataContext.Provider>
  );
}

export function useThemeData() {
  const ctx = useContext(ThemeDataContext);
  if (!ctx) throw new Error('useThemeData must be used within ThemeProvider');
  return ctx;
}

export function useThemeSetter() {
  const ctx = useContext(ThemeSetterContext);
  if (!ctx) throw new Error('useThemeSetter must be used within ThemeProvider');
  return ctx;
}
