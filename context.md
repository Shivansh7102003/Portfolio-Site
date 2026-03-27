# Portfolio Website — Context

## Project Overview
A randomized portfolio website for Shivansh Sharma (AI/ML Developer). The website serves 20 completely different visual themes at random on each visit.

## Key Architecture Decisions
- **Framework**: React (via Vite) — SPA with no backend needed
- **Theme System**: Content-Theme decoupled architecture — single data layer, 20 independent rendering layers
- **Code Splitting**: React.lazy() with dynamic imports — only 1 theme loaded per visit (~30-50KB instead of full bundle)
- **Styling**: CSS Modules per theme for complete style isolation
- **Deployment**: Cloudflare Pages or Vercel — CDN-served static site
- **Content**: Centralized `portfolio.js` file consumed by all themes

## Key Files
- `implementation.md` — Full architecture, theme definitions, project inventory, user flow, and phased build plan

## GitHub Profile
- Username: Shivansh7102003
- 20 repositories total
- Key repos: Multi-Agent Task Automation System, RAG-based Company Knowledge Assistant, Vectorless Chat Bot, Marco AI Interview Simulator, RAGAII, AI Agents Journey

## Resume Highlights
- 3 professional experiences (Shodh AI, Netparam, Celebal Technologies)
- B.Tech CS (AI/ML) — Suresh Gyan Vihar University (2022-2026)
- Reliance Undergraduate Scholar (Top 0.25%)
- ICML 41st Conference co-author
