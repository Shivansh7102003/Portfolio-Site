# Requirements: Shivansh Sharma Portfolio

**Defined:** 2026-03-28
**Core Value:** 20-theme randomized portfolio showcasing AI/ML engineering creativity

## v1 Requirements

### Foundation

- [ ] **FOUND-01**: Vite + React project scaffolded with package.json, vite.config.js, index.html, main.jsx, App.jsx
- [ ] **FOUND-02**: Global CSS resets in index.css (minimal, no theme-specific styles)
- [ ] **FOUND-03**: portfolio.js contains all content: meta, bio (3 lengths), skills (tiered), experience (3 roles), projects (20), achievements, education, links
- [ ] **FOUND-04**: ThemeContext provides theme ID and portfolio data to all components via React Context
- [ ] **FOUND-05**: Theme selection logic: URL param (?theme=X) → sessionStorage → Math.random() → store in sessionStorage
- [ ] **FOUND-06**: ThemeOrchestrator dynamically imports selected theme via React.lazy with Suspense fallback
- [ ] **FOUND-07**: LoadingScreen shows branded animation while theme chunk loads (covers viewport, opaque background)
- [ ] **FOUND-08**: ErrorBoundary catches chunk load failures and shows friendly fallback with retry
- [ ] **FOUND-09**: vite.config.js configured with manualChunks splitting each theme into separate JS file

### Themes

- [ ] **THEME-01**: Neural Network — dark futuristic, node-graph backgrounds, parallax scroll, animated neural connections
- [ ] **THEME-02**: Terminal — retro hacker CLI aesthetic, typewriter text, blinking cursor, command-style navigation
- [ ] **THEME-03**: Glassmorphism — frosted glass cards, gradient background, card-based grid, hover blur transitions
- [ ] **THEME-04**: Brutalist — raw anti-design, bold typography, broken grid, glitch effects, harsh transitions
- [ ] **THEME-05**: Neomorphism — soft extruded UI, clean sections, subtle press/lift animations
- [ ] **THEME-06**: Cyberpunk — neon-soaked, asymmetric panels, neon glow pulses, scanline effects
- [ ] **THEME-07**: Minimalist Zen — ultra-clean Japanese-inspired, generous whitespace, fade-in on scroll
- [ ] **THEME-08**: Retro Pixel — 8-bit aesthetic, pixel-bordered sections, pixel transitions
- [ ] **THEME-09**: Blueprint — engineering schematic, grid lines, drawing/sketching animation reveals
- [ ] **THEME-10**: Magazine Editorial — high-end print magazine, multi-column layouts, page-flip transitions
- [ ] **THEME-11**: Space Explorer — outer space, parallax star fields, floating elements
- [ ] **THEME-12**: Data Dashboard — analytics dashboard, cards and charts, live-updating counters
- [ ] **THEME-13**: Origami Paper — folded paper style, sections unfold on scroll, paper-fold CSS transforms
- [ ] **THEME-14**: Neon Night — dark with vibrant neon accents, full-screen sections, text glow effects
- [ ] **THEME-15**: Vintage Typewriter — old typewriter aesthetic, scrollable document, sepia tones, paper texture
- [ ] **THEME-16**: Circuit Board — PCB/hardware aesthetic, electricity flow animations along traces
- [ ] **THEME-17**: Gradient Mesh — vibrant gradient mesh backgrounds, bento-grid layout, morphing gradients
- [ ] **THEME-18**: Sci-Fi HUD — heads-up display, circular/radial layouts, HUD scanning animations
- [ ] **THEME-19**: Geometric Abstract — bold geometric shapes, Bauhaus-inspired, shape morphing transitions
- [ ] **THEME-20**: Nature Organic — organic shapes, earth tones, botanical, leaf/branch growing animations

### Content Sections

- [ ] **CONT-01**: Hero section displays name, title ("AI/ML Engineer"), and tagline in every theme
- [ ] **CONT-02**: Projects section shows all 20 projects with name, description, tech stack, GitHub link, and status indicator
- [ ] **CONT-03**: Flagship projects (4) are prominently featured; supporting (5) and learning (11) are secondary
- [ ] **CONT-04**: Experience section shows 3 roles (Shodh AI, Netparam, Celebal) with company, duration, and key metrics
- [ ] **CONT-05**: Skills section displays tiered skills: Tier 1 (headline), Tier 2 (supporting), Tier 3 (tools)
- [ ] **CONT-06**: Achievements section displays Reliance Scholar badge and ICML co-author badge
- [ ] **CONT-07**: Contact section provides email, LinkedIn, and GitHub links
- [ ] **CONT-08**: In-progress/empty repos display as "Currently Exploring" with technology tags, not broken links
- [ ] **CONT-09**: Each theme is fully responsive at desktop (1440px), tablet (768px), and mobile (375px)

### Polish

- [ ] **POLISH-01**: LoadingScreen displays branded animation during theme chunk fetch (covers full viewport)
- [ ] **POLISH-02**: ?theme=X URL parameter allows sharing specific theme experiences (1-20)
- [ ] **POLISH-03**: URL updates automatically with ?theme=X after theme selection for shareability
- [ ] **POLISH-04**: sessionStorage persists theme within session (same tab), new tab gets new random theme

## v2 Requirements

Deferred to future milestone.

### SEO & Meta

- **SEO-01**: Dynamic title and meta tags per theme via react-helmet-async
- **SEO-02**: Open Graph tags with theme-specific descriptions
- **SEO-03**: JSON-LD structured data for Person schema

### Enhanced Features

- **ENH-01**: Browse All Themes modal with thumbnail previews
- **ENH-02**: Smooth fade transition between theme switches
- **ENH-03**: Analytics integration (theme popularity tracking)
- **ENH-04**: Custom domain setup with Cloudflare Pages

## Out of Scope

| Feature | Reason |
|---------|--------|
| Manual theme switch UI | User explicitly rejected — auto-randomize only |
| TypeScript | JavaScript for faster scaffold, simpler scope |
| React Router | Single-page scroll, no multi-page routing |
| Blog/CMS | Static content from resume + GitHub data |
| Backend/API | Pure static SPA |
| SSR/SSG | Client-side rendering sufficient for portfolio |
| User authentication | Portfolio is public |
| Heavy animation libraries globally | CSS animations first, framer-motion per-theme if needed |
| Tailwind CSS | CSS Modules provide complete theme isolation |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUND-01 to FOUND-09 | Phase 1 (Scaffold) | Pending |
| THEME-01 to THEME-20 | Phase 2 (Themes) | Pending |
| CONT-01 to CONT-09 | Phase 2 (Themes) | Pending |
| POLISH-01 to POLISH-04 | Phase 1 (Scaffold) | Pending |

**Coverage:**
- v1 requirements: 36 total
- Mapped to phases: 36
- Unmapped: 0 ✓

---
*Requirements defined: 2026-03-28*
*Last updated: 2026-03-28 after initial definition*
