# Shivansh Sharma — Portfolio Website

## What This Is

A high-performance, dynamic portfolio website for an AI/ML developer that randomly serves one of 20 completely distinct UI themes on every visit or reload. The portfolio itself becomes a showcase of engineering creativity — content is decoupled from presentation, and no two visits look the same.

## Core Value

The website must never look the same twice — 20 radically different visual themes are loaded at random on every visit, demonstrating both technical depth (AI/ML projects) and engineering creativity (theme architecture).

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] React + Vite SPA with aggressive code splitting (only 1 of 20 themes loads per visit)
- [ ] 20 completely distinct visual themes with different color palettes, layouts, animations, typography
- [ ] Content data layer decoupled from theme presentation (single portfolio.js consumed by all themes)
- [ ] Theme randomization on page load/reload (Math.random() + sessionStorage for session persistence)
- [ ] No manual theme switch UI — theme changes only on reload/revisit
- [ ] Optional ?theme=X URL parameter for sharing specific themes
- [ ] Responsive design across desktop (1440px), tablet (768px), mobile (375px)
- [ ] Graceful handling of empty/in-progress GitHub repos (framed as "Upcoming" or "Currently Exploring")
- [ ] Cloudflare Pages deployment with SPA fallback
- [ ] Performance targets: FCP < 1.0s, LCP < 2.0s, total bundle per visit < 80KB gzipped

### Out of Scope

- [Backend/API] — Pure static SPA, no server needed
- [Manual theme switch UI/button] — Randomization is automatic only
- [TypeScript] — JavaScript for faster scaffold, simpler portfolio scope
- [React Router] — Single-page scroll, no multi-page routing
- [Heavy animation libraries] — CSS animations for first 5 themes, selective framer-motion later
- [Blog/CMS integration] — Static content only from resume + GitHub data
- [User authentication] — Portfolio is public, no login needed

## Context

- **Developer:** Shivansh Sharma — AI/ML Engineer, B.Tech CS (AI/ML) at Suresh Gyan Vihar University (2022–2026)
- **Stack:** Python, Deep Learning, RAG, Multi-Agent Systems, LLMs (GPT, DeepSeek)
- **Experience:** Shodh AI (ML Intern), Netparam Technologies (DS Developer & Trainer), Celebal Technologies (Data Science Intern)
- **Key achievements:** Reliance Undergraduate Scholar (Top 0.25%), ICML 41st Conference co-author
- **GitHub:** 20 repositories — 4 flagship (Multi-Agent, RAG Assistant, Vectorless Chat Bot, Marco AI Interview), 5 supporting, 11 learning
- **Design reference:** implementation.md contains full architecture, theme catalog, content data model, and phased build plan

## Constraints

- **Tech stack:** React + Vite + JavaScript (no TypeScript)
- **Styling:** CSS Modules per theme for complete style isolation
- **Deployment:** Cloudflare Pages (primary), Vercel (alternative)
- **Performance:** Only 1 theme chunk loads per visit (~30-50KB), main bundle ~25KB gzipped
- **Content:** Decoupled from themes — single portfolio.js data file, themes consume never define
- **Theme selection:** Client-side Math.random(), sessionStorage persistence, no backend
- **Fonts:** Max 2 Google Fonts per theme, font-display: swap, dynamic loading

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| React + Vite | Fast builds, excellent lazy loading, massive ecosystem | — Pending |
| CSS Modules | Complete style isolation between 20 themes | — Pending |
| Client-side randomization | No backend needed, pure static SPA | — Pending |
| No manual theme UI | Theme changes only on reload/revisit per user preference | — Pending |
| sessionStorage for session | Consistent theme within session, new random on new tab | — Pending |
| ?theme=X URL param | Shareability without manual switch UI | — Pending |
| All 20 themes built now | User requested full build, not phased subset | — Pending |

---
*Last updated: 2026-03-28 — Milestone v1.0 started*
