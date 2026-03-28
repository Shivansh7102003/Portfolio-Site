import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import portfolioData from '../data/portfolio.js';

const ThemeDataContext = createContext(null);
const ThemeSetterContext = createContext(null);

const THEME_COUNT = portfolioData.themeCount;

function selectTheme() {
  return Math.floor(Math.random() * THEME_COUNT);
}

export function ThemeProvider({ children }) {
  const [themeIndex, setThemeIndex] = useState(selectTheme);

  const switchTheme = useCallback((newIndex) => {
    const clamped = Math.max(0, Math.min(THEME_COUNT - 1, newIndex));
    setThemeIndex(clamped);
  }, []);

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
