# Phase 1: Foundation & Content Layer - Context

**Gathered:** 2026-03-28
**Status:** Ready for planning

<domain>
## Phase Boundary

Scaffold the Vite + React project, build the portfolio content data layer (portfolio.js), create the theme orchestration system (ThemeOrchestrator with React.lazy + Suspense + ErrorBoundary), build the branded LoadingScreen, configure Vite manualChunks for code splitting, and set up the ?theme=X URL param + sessionStorage theme persistence. This phase delivers a working pipeline where a placeholder theme renders with real content data.

</domain>

<decisions>
## Implementation Decisions

### Project Scaffold
- Vite + React (JavaScript, not TypeScript)
- package.json with react ^19, react-dom ^19, vite ^6, @vitejs/plugin-react ^4
- index.html with `<div id="root">` and minimal reset CSS
- main.jsx as Vite entry point rendering `<App />`
- App.jsx wrapping `<ThemeProvider>` → `<ThemeOrchestrator>`

### Content Data Layer
- Single `src/data/portfolio.js` file exporting all portfolio content
- Schema: meta, bio (short/medium/long), skills (tiered), experience (3 roles with metrics), projects (20 with tiers), achievements, education, links
- All themes consume this via React Context — no theme hardcodes content

### Theme Orchestration
- Split React Context: ThemeDataContext (theme ID + data) + ThemeSetterContext (setter function)
- Theme selection: URL param (?theme=1-20) → sessionStorage → Math.random() → store
- React.lazy(() => import(`./themes/ThemeXX/index.jsx`)) for each theme
- Suspense with LoadingScreen fallback
- ErrorBoundary with friendly fallback + retry
- sessionStorage persists within session, new tab = new random

### Build Configuration
- vite.config.js with manualChunks: react-vendor, per-theme chunks, generic vendor
- CSS Modules config: generateScopedName with [name]_[local]_[hash]
- Do NOT chunk .css files — let Rollup handle

### Claude's Discretion
- All file structure and naming conventions at Claude's discretion
- Placeholder theme design at Claude's discretion (simple but functional)

</decisions>

<code_context>
## Existing Code Insights

### Reusable Assets
- implementation.md contains full architecture, theme definitions, content model, and project data
- context.md and progress.md provide additional project context
- shivansh resume.pdf contains resume data for content extraction

### Established Patterns
- No existing codebase — greenfield project
- Architecture defined in implementation.md and .planning/research/

### Integration Points
- vite.config.js → manualChunks must match /themes/ path pattern
- index.html → root div for React mount
- src/main.jsx → Vite entry point
- src/App.jsx → wraps ThemeProvider + ThemeOrchestrator

</code_context>

<specifics>
## Specific Ideas

- User confirmed: JavaScript (not TypeScript)
- User confirmed: Cloudflare Pages deployment target
- User confirmed: No manual theme switch button — auto-randomize on reload/revisit only
- User confirmed: All 20 themes built in this milestone
- ?theme=X URL param for sharing (auto-updates URL after selection)
- Branded loading screen during theme chunk fetch
- Error boundary with friendly fallback on chunk load failure

</specifics>

<deferred>
## Deferred Ideas

None — all decisions resolved in prior discussion and requirements approval.

</deferred>
