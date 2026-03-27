# Features Research — 20-Theme Portfolio

**Researched:** 2026-03-28
**Focus:** Feature categories, table stakes vs differentiators vs anti-patterns

## Feature Categories

### 1. Theme System (Core)

**Table Stakes:**
- Random theme selection on page load
- Theme persists within session (no flicker on navigation)
- Loading state during theme chunk fetch
- Responsive layout for each theme (desktop/tablet/mobile)

**Differentiators:**
- 20 completely distinct visual experiences (not just color swaps)
- Each theme has unique layout structure, typography, animation signature
- Optional ?theme=X URL param for sharing specific themes
- Branded loading screen during theme fetch

**Anti-Features (Avoid):**
- ❌ Manual theme switch button/selector — user explicitly rejected
- ❌ Theme preview thumbnails on first load — adds complexity, breaks surprise factor
- ❌ Transition animations between themes — unnecessary since no manual switching

### 2. Content Presentation

**Table Stakes:**
- Hero section with name, title, tagline
- Projects section with descriptions, tech stack, GitHub links
- Experience section with roles, companies, metrics
- Skills section (tiered: headline, supporting, tools)
- Contact section with email, LinkedIn, GitHub links
- Education section

**Differentiators:**
- Graceful handling of empty/in-progress repos → "Currently Exploring" or "Upcoming"
- Project metrics highlighted (e.g., "90% accuracy", "+20% consistency")
- Tiered project display: flagship projects prominent, supporting/learning secondary
- Professional narrative arc: progression from data science → ML → RAG/multi-agent
- Achievement badges (Reliance Scholar, ICML co-author)

**Anti-Features (Avoid):**
- ❌ Blog/CMS integration — static content only
- ❌ Comments/interactivity — portfolio is showcase, not social
- ❌ Download resume button (unless PDF asset available) — link to GitHub/LinkedIn sufficient

### 3. Performance

**Table Stakes:**
- Fast initial load (FCP < 1.0s)
- No layout shift during theme load
- Mobile-responsive

**Differentiators:**
- Only 1 of 20 theme chunks loads per visit (~95% code reduction)
- Main bundle ~25KB gzipped — loads instantly
- Per-theme CSS Modules — no unused CSS ships
- Dynamic font loading — only fonts for selected theme load

**Anti-Features (Avoid):**
- ❌ Preloading all themes — defeats code splitting purpose
- ❌ Heavy animation libraries loaded globally — only where needed
- ❌ Large images/assets in main bundle — lazy load below fold

### 4. SEO & Sharing

**Table Stakes:**
- Proper meta tags (title, description)
- Open Graph tags for social sharing
- Mobile viewport meta

**Differentiators:**
- ?theme=X URL param for sharing specific theme experiences
- Each theme could have unique OG description
- Structured data (JSON-LD Person schema)

**Anti-Features (Avoid):**
- ❌ Server-side rendering — adds complexity, defeats SPA simplicity
- ❌ Sitemap with 20 theme variations — duplicate content risk
- ❌ react-helmet-async in main bundle — only if SEO is critical priority

## Complexity Assessment

| Feature | Complexity | Priority |
|---------|-----------|----------|
| Theme randomization + sessionStorage | Low | Must-have |
| 20 distinct theme layouts | High | Must-have |
| Content data layer (portfolio.js) | Medium | Must-have |
| Responsive design (20 themes × 3 breakpoints) | High | Must-have |
| Graceful empty repo handling | Low | Must-have |
| ?theme=X URL param | Low | Nice-to-have |
| Branded loading screen | Low | Nice-to-have |
| Dynamic font loading | Medium | Nice-to-have |
| SEO meta tags | Medium | Phase 5 |

## Dependencies on Existing Architecture

- Content data model (portfolio.js schema) must be built FIRST — all themes depend on it
- ThemeOrchestrator must be built SECOND — themes can't load without it
- Individual themes can be built in ANY order once orchestrator exists
- Responsive CSS must be included IN each theme's CSS Module (not separate)

---
*Based on implementation.md theme catalog and content model*
