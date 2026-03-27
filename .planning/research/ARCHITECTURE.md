# Architecture Research — 20-Theme Portfolio

**Researched:** 2026-03-28
**Focus:** Component tree, file structure, data flow, build order

## Component Tree

```
App.jsx
├── ThemeProvider (Context — split: data + setter)
│   └── ThemeOrchestrator
│       ├── LoadingScreen (Suspense fallback)
│       ├── ErrorBoundary (chunk load failure)
│       └── <LazyTheme /> (1 of 20, dynamically imported)
│           └── Theme content sections:
│               ├── Hero
│               ├── About/Bio
│               ├── Skills
│               ├── Experience
│               ├── Projects
│               ├── Achievements
│               └── Contact
```

## File Structure

```
src/
├── data/
│   └── portfolio.js                    # Single source of truth for ALL content
├── context/
│   └── ThemeContext.jsx                # Split context: ThemeDataContext + ThemeSetterContext
├── components/
│   ├── ThemeOrchestrator.jsx           # Random selection, lazy import, Suspense, error boundary
│   └── LoadingScreen.jsx              # Branded loading animation
├── themes/
│   ├── Theme01_NeuralNetwork/
│   │   ├── index.jsx                  # Theme component (default export)
│   │   └── styles.module.css          # Scoped CSS (no leakage)
│   ├── Theme02_Terminal/
│   │   ├── index.jsx
│   │   └── styles.module.css
│   ├── ... (Theme03 through Theme19)
│   └── Theme20_NatureOrganic/
│       ├── index.jsx
│       └── styles.module.css
├── App.jsx                            # Entry: ThemeProvider → ThemeOrchestrator
├── main.jsx                           # Vite entry: ReactDOM.createRoot
└── index.css                          # Minimal global resets only
```

## Data Flow

```
portfolio.js (static data)
    ↓ import
ThemeContext.Provider (wraps entire app)
    ↓ useContext
ThemeOrchestrator
    ↓ reads theme index from context
    ↓ React.lazy(() => import(`./themes/ThemeXX`))
    ↓ Suspense → LoadingScreen while chunk loads
    ↓ mounts selected theme
LazyTheme (receives data via useContext)
    ↓ renders with CSS Module classes
    ↓ all content from portfolio.js
```

## Integration Points

### 1. portfolio.js → ThemeContext

- portfolio.js exports a plain JS object with: meta, bio, skills, experience, projects, achievements, education
- ThemeContext wraps this data in a React Context provider
- All themes access data via `useContext(ThemeDataContext)`

### 2. ThemeOrchestrator → Theme Components

- ThemeOrchestrator maintains a map of 20 lazy-loaded theme components
- Selection logic: URL param → sessionStorage → Math.random()
- `React.lazy()` for each theme — only selected chunk downloads
- `Suspense` wraps the lazy component with LoadingScreen fallback
- `ErrorBoundary` wraps Suspense for chunk load failure recovery

### 3. Vite Config → Build Output

- `manualChunks` ensures each theme is a separate JS file
- React + ReactDOM in separate `react-vendor` chunk (cached forever)
- CSS handled by CSS Modules — scoped automatically per theme
- Build output: index.html + main.js + 20 theme chunks + CSS

### 4. Theme Components → Content

- Each theme is a self-contained layout component
- Receives all data via React Context (no props drilling)
- Uses CSS Module classes for all styling
- May import theme-specific fonts dynamically

## Build Order (Dependencies)

| Order | Component | Depends On | Can Build In Parallel? |
|-------|-----------|------------|----------------------|
| 1 | `portfolio.js` | Nothing | — |
| 2 | `index.css` (global resets) | Nothing | Yes, with #1 |
| 3 | `ThemeContext.jsx` | portfolio.js | No |
| 4 | `LoadingScreen.jsx` | index.css | Yes, with #3 |
| 5 | `ThemeOrchestrator.jsx` | ThemeContext, LoadingScreen | No |
| 6 | `App.jsx` | ThemeOrchestrator | No |
| 7 | `main.jsx` | App.jsx | No |
| 8 | `vite.config.js` | Nothing (build config) | Yes, anytime |
| 9 | `index.html` | Nothing | Yes, anytime |
| 10 | `Theme01-20/` (each) | portfolio.js, ThemeContext | All 20 in parallel |

## Critical Architecture Decisions

### React Context Split (Performance)

Split into two contexts to prevent unnecessary re-renders:
- `ThemeDataContext` — current theme ID (consumers re-render on change)
- `ThemeSetterContext` — setter function (stable reference, no re-renders)

### Theme Selection Algorithm

```js
function selectTheme() {
  // 1. URL param override (?theme=7)
  const urlParams = new URLSearchParams(window.location.search);
  const urlTheme = urlParams.get('theme');
  if (urlTheme && urlTheme >= 1 && urlTheme <= 20) return parseInt(urlTheme) - 1;

  // 2. Session persistence
  const stored = sessionStorage.getItem('portfolio-theme');
  if (stored !== null) return parseInt(stored);

  // 3. Random selection
  const random = Math.floor(Math.random() * 20);
  sessionStorage.setItem('portfolio-theme', random);
  return random;
}
```

### Error Boundary Pattern

```jsx
class ThemeErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <FallbackTheme />;
    return this.props.children;
  }
}
```

---
*Based on implementation.md architecture, React lazy loading patterns, and Vite best practices*
