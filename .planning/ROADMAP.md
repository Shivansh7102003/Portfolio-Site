# Roadmap: Shivansh Sharma Portfolio — v1.0

**Created:** 2026-03-28
**Milestone:** v1.0 — 20-Theme Randomized Portfolio
**Total phases:** 3
**Requirements:** 36 total

---

## Phase 1: Foundation & Content Layer ✓

**Goal:** Scaffold the project, build the content data layer, create the theme orchestration system, and set up the build pipeline.

**Requirements:** FOUND-01, FOUND-02, FOUND-03, FOUND-04, FOUND-05, FOUND-06, FOUND-07, FOUND-08, FOUND-09, POLISH-01, POLISH-02, POLISH-03, POLISH-04

**Success Criteria:**
1. Vite + React project runs locally with `npm run dev`
2. ThemeOrchestrator randomly selects and lazy-loads a theme on each visit
3. sessionStorage persists theme within session; new tab gets new random theme
4. ?theme=X URL parameter overrides random selection and updates URL
5. LoadingScreen displays during theme chunk fetch
6. ErrorBoundary catches chunk load failures with friendly fallback
7. Build output contains 20+ separate theme chunk files

**Tasks:**
- Initialize Vite + React project (package.json, vite.config.js, index.html)
- Create portfolio.js with all content data (meta, bio, skills, experience, projects, achievements, education)
- Build ThemeContext.jsx (split data + setter contexts)
- Build ThemeOrchestrator.jsx (random selection, React.lazy, Suspense, ErrorBoundary)
- Build LoadingScreen.jsx (branded loading animation)
- Build App.jsx and main.jsx (entry points)
- Configure vite.config.js with manualChunks for theme splitting
- Create index.css with minimal global resets
- Create one placeholder theme to test pipeline end-to-end

---

## Phase 2: Themes 1–10 ✓

**Goal:** Build the first 10 themes with full content integration and responsive design.

**Requirements:** THEME-01, THEME-02, THEME-03, THEME-04, THEME-05, THEME-06, THEME-07, THEME-08, THEME-09, THEME-10, CONT-01, CONT-02, CONT-03, CONT-04, CONT-05, CONT-06, CONT-07, CONT-08, CONT-09

**Success Criteria:**
1. Each of the 10 themes renders all content sections (hero, projects, experience, skills, achievements, contact)
2. Each theme has unique layout, color palette, typography, and animation signature
3. Empty/in-progress repos display as "Currently Exploring" in all themes
4. Each theme is responsive at 1440px, 768px, and 375px
5. Each theme loads as a separate chunk (< 50KB)

**Themes:**
1. Neural Network — dark futuristic, parallax, animated nodes
2. Terminal — retro CLI, typewriter effect, blinking cursor
3. Glassmorphism — frosted glass cards, gradient background
4. Brutalist — raw anti-design, bold typography, glitch effects
5. Neomorphism — soft extruded UI, subtle animations
6. Cyberpunk — neon-soaked, asymmetric panels, scanlines
7. Minimalist Zen — ultra-clean, whitespace, fade-in scroll
8. Retro Pixel — 8-bit aesthetic, pixel borders, retro transitions
9. Blueprint — engineering schematic, grid lines, drawing reveals
10. Magazine Editorial — print-style, multi-column, page-flip transitions

---

## Phase 3: Themes 11–20 ✓

**Goal:** Build the remaining 10 themes with full content integration and responsive design.

**Requirements:** THEME-11, THEME-12, THEME-13, THEME-14, THEME-15, THEME-16, THEME-17, THEME-18, THEME-19, THEME-20, CONT-01, CONT-02, CONT-03, CONT-04, CONT-05, CONT-06, CONT-07, CONT-08, CONT-09

**Success Criteria:**
1. Each of the 10 themes renders all content sections (hero, projects, experience, skills, achievements, contact)
2. Each theme has unique layout, color palette, typography, and animation signature
3. Empty/in-progress repos display as "Currently Exploring" in all themes
4. Each theme is responsive at 1440px, 768px, and 375px
5. Each theme loads as a separate chunk (< 50KB)

**Themes:**
11. Space Explorer — parallax stars, floating elements
12. Data Dashboard — analytics cards, charts, counters
13. Origami Paper — paper-fold transforms, unfold on scroll
14. Neon Night — dark + vibrant neon, text glow, gradient borders
15. Vintage Typewriter — sepia tones, paper texture, document-style
16. Circuit Board — PCB traces, electricity flow animations
17. Gradient Mesh — morphing gradient backgrounds, bento grid
18. Sci-Fi HUD — circular layouts, scanning animations
19. Geometric Abstract — Bauhaus shapes, geometric transitions
20. Nature Organic — earth tones, organic curves, leaf animations

---

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUND-01 | Phase 1 | ✓ Complete |
| FOUND-02 | Phase 1 | ✓ Complete |
| FOUND-03 | Phase 1 | ✓ Complete |
| FOUND-04 | Phase 1 | ✓ Complete |
| FOUND-05 | Phase 1 | ✓ Complete |
| FOUND-06 | Phase 1 | ✓ Complete |
| FOUND-07 | Phase 1 | ✓ Complete |
| FOUND-08 | Phase 1 | ✓ Complete |
| FOUND-09 | Phase 1 | ✓ Complete |
| POLISH-01 | Phase 1 | ✓ Complete |
| POLISH-02 | Phase 1 | ✓ Complete |
| POLISH-03 | Phase 1 | ✓ Complete |
| POLISH-04 | Phase 1 | ✓ Complete |
| THEME-01 to THEME-10 | Phase 2 | ✓ Complete |
| THEME-11 to THEME-20 | Phase 3 | ✓ Complete |
| CONT-01 to CONT-09 | Phase 2, 3 | ✓ Complete |

**Coverage:** 36/36 requirements mapped and complete ✓

---
*Roadmap created: 2026-03-28*
