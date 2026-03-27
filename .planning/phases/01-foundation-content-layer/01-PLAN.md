# Phase 1: Foundation & Content Layer - Plan

**Created:** 2026-03-28
**Phase:** 1
**Requirements:** FOUND-01 to FOUND-09, POLISH-01 to POLISH-04

## Tasks

### Task 1: Initialize Vite + React Project
- Create package.json with dependencies (react, react-dom, vite, @vitejs/plugin-react)
- Create vite.config.js with manualChunks and CSS Modules config
- Create index.html with root div
- Run npm install

**Verifies:** FOUND-01, FOUND-09

### Task 2: Create Portfolio Content Data
- Create src/data/portfolio.js with all content:
  - meta (name, title, tagline, email, links)
  - bio (short, medium, long)
  - skills (3 tiers)
  - experience (3 roles with metrics)
  - projects (20 repos with tiers, tech stacks, descriptions)
  - achievements (Reliance Scholar, ICML co-author)
  - education

**Verifies:** FOUND-03

### Task 3: Build Theme Context & Selection Logic
- Create src/context/ThemeContext.jsx
- Split context: ThemeDataContext + ThemeSetterContext
- Theme selection: URL param → sessionStorage → Math.random()
- ?theme=X URL param support (POLISH-02, POLISH-03, POLISH-04)

**Verifies:** FOUND-04, FOUND-05, POLISH-02, POLISH-03, POLISH-04

### Task 4: Build LoadingScreen
- Create src/components/LoadingScreen.jsx
- Branded animation, opaque background, covers full viewport

**Verifies:** FOUND-07, POLISH-01

### Task 5: Build ThemeOrchestrator
- Create src/components/ThemeOrchestrator.jsx
- React.lazy for all 20 theme imports
- Suspense with LoadingScreen fallback
- ErrorBoundary with friendly fallback + retry

**Verifies:** FOUND-06, FOUND-08

### Task 6: Build Entry Points
- Create src/App.jsx (ThemeProvider → ThemeOrchestrator)
- Create src/main.jsx (Vite entry)
- Create src/index.css (minimal global resets)
- Create one placeholder theme for pipeline test

**Verifies:** FOUND-01, FOUND-02

### Task 7: Verify Build Pipeline
- Run npm run dev — confirm it works
- Run npm run build — confirm 20+ theme chunks in output
- Test ?theme=X URL param
- Test sessionStorage persistence

**Verifies:** FOUND-09 (manualChunks splitting)

## Success Criteria

1. `npm run dev` runs without errors
2. ThemeOrchestrator randomly selects and lazy-loads a theme
3. sessionStorage persists theme within session; new tab = new random
4. ?theme=X URL param overrides selection and updates URL
5. LoadingScreen displays during theme chunk fetch
6. ErrorBoundary catches chunk load failures
7. `npm run build` output contains 20+ separate theme chunk files
