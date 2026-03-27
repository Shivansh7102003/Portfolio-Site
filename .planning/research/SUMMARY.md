# Research Summary — 20-Theme Portfolio

**Synthesized:** 2026-03-28

## Stack Additions

| Package | Purpose | When |
|---------|---------|------|
| `react` + `react-dom` ^19.0 | Core framework | Always |
| `vite` ^6.0 | Build tool | Always |
| `@vitejs/plugin-react` ^4.0 | React integration | Always |
| `framer-motion` ^11.0 | Complex animations | Only select themes (Neural Network, Cyberpunk, Space Explorer) |

**NOT needed:** Redux, Zustand, React Router, Tailwind, Axios, Lodash

## Feature Table Stakes

**Must Build:**
- 20 distinct theme layouts (not just color swaps) with unique typography, animations, structure
- Content data layer (portfolio.js) consumed by all themes
- Theme randomization via Math.random() + sessionStorage
- Responsive design (1440px, 768px, 375px) for all 20 themes
- Graceful empty repo handling → "Currently Exploring" framing
- Branded loading screen during theme chunk fetch
- Error boundary for chunk load failures

**Differentiators:**
- 20 radically different visual experiences
- Professional narrative arc (data science → ML → RAG/multi-agent)
- Project metrics highlighted (accuracy %, efficiency gains)
- ?theme=X URL param for sharing

**Avoid:**
- ❌ Manual theme switch UI (user rejected)
- ❌ Blog/CMS integration
- ❌ Heavy animation libraries globally
- ❌ Preloading all themes
- ❌ SSR (adds complexity)

## Architecture Essentials

**Component Tree:**
```
App → ThemeProvider → ThemeOrchestrator → LoadingScreen (fallback)
                                        → ErrorBoundary
                                        → <LazyTheme /> (1 of 20)
```

**Data Flow:**
```
portfolio.js → ThemeContext.Provider → ThemeOrchestrator (selects theme)
                                    → LazyTheme (reads via useContext)
```

**Build Order:**
1. portfolio.js + index.css (foundation)
2. ThemeContext.jsx (state management)
3. LoadingScreen.jsx + vite.config.js + index.html (parallel)
4. ThemeOrchestrator.jsx (depends on ThemeContext + LoadingScreen)
5. App.jsx + main.jsx (entry points)
6. All 20 themes (parallel, each depends on portfolio.js + ThemeContext)

## Watch Out For (Top 5 Pitfalls)

1. **Bundle bloat** — Vite manualChunks MUST split themes by path. Verify build output shows 20+ separate files.
2. **CSS leakage** — CSS Modules ONLY for theme styles. No global CSS per theme. No `:global` selectors.
3. **FOUC** — LoadingScreen with opaque background covers viewport until theme mounts. CSS in main bundle.
4. **Responsive across 20 themes** — 20 × 3 breakpoints = 60 implementations. Test each theme at all 3 widths immediately.
5. **manualChunks order** — Match `/themes/` path BEFORE generic `node_modules` catchall. Do NOT chunk `.css` files.

---
*Sources: STACK.md, FEATURES.md, ARCHITECTURE.md, PITFALLS.md*
