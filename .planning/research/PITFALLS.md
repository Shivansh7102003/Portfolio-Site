# Pitfalls Research — 20-Theme Portfolio

**Researched:** 2026-03-28
**Focus:** Common mistakes, integration pitfalls, warning signs

## Critical Pitfalls

### 1. Bundle Bloat (20 Themes × Code)

**Risk:** All 20 themes load on every visit, creating 500KB+ bundle.

**Warning Signs:**
- Build output shows single large JS file
- Lighthouse "Reduce unused JavaScript" warning
- Network tab shows all theme chunks downloading

**Prevention:**
- Vite `manualChunks` must explicitly split themes by path matching
- Verify build output: `dist/assets/` should show 20+ separate theme JS files
- Test with network throttling — only 1 theme chunk should appear

**Phase to Address:** Phase 1 (Vite config)

### 2. CSS Leakage Between Themes

**Risk:** One theme's styles bleed into another, breaking layouts.

**Warning Signs:**
- Theme renders differently than expected
- Class name collisions in dev tools
- Styles from one theme visible in another

**Prevention:**
- CSS Modules (`.module.css`) for ALL theme styles — no global CSS per theme
- Avoid `:global` selectors in theme CSS
- Each theme wraps in a root class from its module
- No shared CSS class names across themes (use unique prefixes)

**Phase to Address:** Every theme build phase

### 3. FOUC (Flash of Unstyled Content)

**Risk:** Brief flash of unstyled content while theme chunk loads.

**Warning Signs:**
- Brief white flash before theme renders
- Content appears unstyled for split second
- Layout jumps during load

**Prevention:**
- Suspense fallback (LoadingScreen) covers entire viewport
- LoadingScreen has opaque background matching brand colors
- LoadingScreen persists until theme is fully mounted
- CSS for LoadingScreen in main bundle (not lazy-loaded)

**Phase to Address:** Phase 1 (LoadingScreen component)

### 4. Layout Shift During Theme Load

**Risk:** Content shifts position when theme CSS finally applies.

**Warning Signs:**
- Cumulative Layout Shift (CLS) score > 0.1
- Elements move after initial render
- Scroll position jumps

**Prevention:**
- LoadingScreen covers viewport — no content visible until theme ready
- Theme component renders complete layout in single mount
- No progressive content loading within themes

**Phase to Address:** Phase 1 (ThemeOrchestrator pattern)

### 5. Font Loading Issues

**Risk:** Multiple font requests per theme slow initial render.

**Warning Signs:**
- Multiple Google Fonts `<link>` tags
- FOIT (Flash of Invisible Text)
- Fonts loading for unused themes

**Prevention:**
- Max 2 Google Fonts per theme
- `font-display: swap` on all font declarations
- Dynamic font loading: inject `<link>` when theme mounts
- Base fonts (Inter, JetBrains Mono) in main bundle, theme-specific fonts lazy

**Phase to Address:** Each theme build phase

### 6. sessionStorage Edge Cases

**Risk:** Theme doesn't randomize as expected in certain scenarios.

**Warning Cases:**
- Same theme shows in new tab (should be new random)
- Theme persists after Ctrl+Shift+N (incognito)
- sessionStorage unavailable (private browsing in some browsers)

**Prevention:**
- sessionStorage (not localStorage) — clears on new tab/window
- Fallback: if sessionStorage unavailable, always use Math.random()
- Don't clear on page reload — only on new session
- URL param (?theme=X) overrides sessionStorage

**Phase to Address:** Phase 1 (ThemeOrchestrator logic)

### 7. Vite manualChunks Misconfiguration

**Risk:** Themes bundled together or CSS files incorrectly chunked.

**Warning Signs:**
- Multiple themes in single chunk file
- CSS bundled into lazy-loaded chunks causing FOUC
- Vite helper functions in theme chunks

**Prevention:**
- Match `/themes/` path pattern BEFORE generic `node_modules` catchall
- Do NOT return chunk name for `.css` files — let Rollup handle
- Explicitly route `@vitejs` and `_virtual` to vendor chunk
- Verify with `npx vite build --debug`

**Phase to Address:** Phase 1 (vite.config.js)

### 8. Responsive Design Across 20 Themes

**Risk:** Each theme needs responsive CSS — 20 × 3 breakpoints = 60 responsive implementations.

**Warning Signs:**
- Theme works on desktop but breaks on mobile
- Inconsistent responsive behavior across themes
- Copy-paste errors in media queries

**Prevention:**
- Use CSS custom properties for responsive values within each theme
- Test each theme at 1440px, 768px, 375px immediately after building
- Consider shared responsive utilities (CSS-only, no JS)
- Build mobile-first in each theme's CSS Module

**Phase to Address:** Each theme build phase (responsive check)

### 9. React.lazy Named Export Issue

**Risk:** `React.lazy` only supports default exports.

**Warning Signs:**
- "Element type is invalid" error
- Theme component doesn't render
- Import succeeds but component is undefined

**Prevention:**
- Every theme's `index.jsx` must use `export default function ThemeXX()`
- If refactoring to named exports, wrap: `lazy(() => import('./Theme').then(m => ({ default: m.Theme })))`

**Phase to Address:** Every theme build phase

### 10. Error Boundary Recovery

**Risk:** Theme chunk fails to load, user sees white screen.

**Warning Signs:**
- Network error in console
- Blank page after load
- No fallback UI

**Prevention:**
- ErrorBoundary wraps Suspense in ThemeOrchestrator
- Fallback UI: "Something went wrong. Refreshing..." with auto-retry
- Log chunk load errors for debugging
- Never show raw error to user

**Phase to Address:** Phase 1 (ThemeOrchestrator)

## Summary: Risk Matrix

| Pitfall | Severity | Likelihood | Phase |
|---------|----------|-----------|-------|
| Bundle bloat | Critical | Medium | Phase 1 |
| CSS leakage | High | High | Every theme |
| FOUC | Medium | Medium | Phase 1 |
| Layout shift | Medium | Medium | Phase 1 |
| Font loading | Low | Medium | Each theme |
| sessionStorage | Low | Low | Phase 1 |
| manualChunks | Critical | Medium | Phase 1 |
| Responsive | High | High | Each theme |
| React.lazy exports | Medium | Low | Each theme |
| Error recovery | High | Low | Phase 1 |

---
*Based on implementation.md optimization strategy and Vite/React lazy loading gotchas*
