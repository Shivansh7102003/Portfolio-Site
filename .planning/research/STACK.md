# Stack Research — 20-Theme Portfolio

**Researched:** 2026-03-28
**Focus:** Exact dependencies for React + Vite SPA with 20 lazy-loaded theme components

## Core Stack

| Package | Version | Purpose | Size (gzip) |
|---------|---------|---------|-------------|
| `react` | ^19.0 | UI framework | ~40KB shared |
| `react-dom` | ^19.0 | DOM renderer | (bundled with react) |
| `@vitejs/plugin-react` | ^4.0 | Vite React integration | build-time only |

## Build Tooling

| Package | Version | Purpose | Notes |
|---------|---------|---------|-------|
| `vite` | ^6.0 | Build tool + dev server | Superior code-splitting, tree-shaking, native ESM |
| `@vitejs/plugin-react` | ^4.0 | React fast refresh, JSX transform | Required for React development |

## Optional (Per-Theme)

| Package | Version | Purpose | When to Use | Size Impact |
|---------|---------|---------|-------------|-------------|
| `react-helmet-async` | ^2.0 | Dynamic `<title>` and `<meta>` tags | SEO phase only | ~3KB |
| `framer-motion` | ^11.0 | Advanced animations | Only for themes needing complex motion (Neural Network, Cyberpunk, Space Explorer) | ~30KB — lazy load per theme |

## Vite Configuration Requirements

### manualChunks (Critical)

```js
manualChunks(id) {
  // React vendor — shared, cacheable forever
  if (id.includes('react') || id.includes('react-dom')) {
    return 'react-vendor';
  }
  // Each theme — separate chunk
  if (id.includes('/themes/')) {
    const match = id.match(/\/themes\/([^/]+)\//);
    if (match) return `theme-${match[1]}`;
  }
  // Everything else from node_modules
  if (id.includes('node_modules')) {
    return 'vendor';
  }
}
```

### CSS Modules Config

```js
css: {
  modules: {
    generateScopedName: '[name]_[local]_[hash:base64:5]',
  },
}
```

## Font Strategy

- **Base fonts (shared):** Inter (sans-serif), JetBrains Mono (monospace)
- **Theme-specific (lazy loaded):**
  - Playfair Display — Magazine Editorial, Vintage Typewriter
  - Space Grotesk — Sci-Fi HUD, Neural Network
  - Load via `<link>` injection when theme mounts, `font-display: swap`
- **Max 2 Google Fonts per theme** to avoid excessive requests

## What NOT to Add

- **No Redux/Zustand** — React Context sufficient for theme ID + content data
- **No React Router** — Single-page scroll, no multi-page routing
- **No Tailwind** — CSS Modules provide complete theme isolation
- **No Axios** — No API calls, static content only
- **No Lodash** — Native JS sufficient for portfolio logic
- **No animation libraries by default** — CSS animations first, framer-motion only where needed

## Integration Points

- `vite.config.js` — manualChunks must split themes, react-vendor, and generic vendor
- `index.html` — base HTML with `<div id="root">`, no-framework CSS reset
- `src/main.jsx` — Vite entry point, renders `<App />`
- `src/App.jsx` — Wraps `<ThemeProvider>` + `<ThemeOrchestrator>`

---
*Research based on implementation.md architecture and Vite best practices (2026)*
