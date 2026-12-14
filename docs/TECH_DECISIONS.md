# Technical Decisions Record (ADR)

**Date:** 2026-12-14

---

## ADR-01: Migrate from Next.js 16 SSR to React 19 + TypeScript + Vite 8
- **Decision:** Replace Next.js 16 SSR with React 19, TypeScript (strict), Vite 8, and `@tailwindcss/vite`.
- **Rationale:** Produces a clean, minimal static `dist/` directory via `npm run build` / `pnpm build` that deploys to any static or shared hosting (cPanel, Apache, Nginx, Netlify, Cloudflare Pages, Vercel) with zero Node.js server dependency and faster cold builds.
- **Trade-offs:** Dynamic server-side CSP nonces (`src/proxy.ts`) are replaced by static host headers (`public/.htaccess` + documented Nginx/Netlify/Cloudflare equivalents) and strict frontend hygiene (zero `dangerouslySetInnerHTML`, zero inline event handlers).

## ADR-02: Remove Three.js 3D Hero in Favor of Editorial Portrait Placeholder
- **Decision:** Remove `three` and `@types/three` completely; replace the 3D hero stage with a locally stored, legally licensed male professional placeholder portrait (`public/assets/profile/profile-active.webp`, Unsplash `photo-1531427186611-ecfd6d936c79`) configured via `src/data/profileConfig.ts`.
- **Rationale:** Aligns with the user's explicit direction to replace the 3D visual with a natural, modern male professional placeholder portrait that can be swapped by replacing a single file without touching React components, while dramatically reducing JS payload and GPU load.

## ADR-03: Independent Dual Theme System (Light + Dark) with Zero FOUC
- **Decision:** Author two distinct semantic token palettes (`:root` for Editorial Warm Paper Light Mode; `[data-theme="dark"]` for Midnight Ink Dark Mode) in `src/styles/tokens.css`, initialized by a minimal synchronous `<script>` in `index.html` reading `localStorage` (`sabrian-theme`) with fallback to `prefers-color-scheme`.
- **Rationale:** Eliminates white/dark theme flash on page load while ensuring WCAG 2.2 AA (`>= 4.5:1` body text, `>= 3:1` UI controls) contrast in both themes independently.

## ADR-04: Compile-Time Typed Bilingual i18n (Bahasa Indonesia + English)
- **Decision:** Implement `LanguageContext` backed by typed `en.ts` and `id.ts` dictionaries conforming to a single `PortfolioDictionary` interface, persisted in `localStorage` (`sabrian-lang`).
- **Rationale:** Zero runtime translation latency, zero external API dependency, 100% coverage of UI labels, navigation, sections, modals, and document metadata (`<html lang>`, `<title>`, `<meta description>`).

## ADR-05: Honest Static Contact Workflow
- **Decision:** Build a validated Contact form with subject, sender name, email, and message fields that composes a sanitized inquiry brief with one-click "Copy Message & Open LinkedIn" and optional `mailto:` handoff when `VITE_CONTACT_EMAIL` is configured.
- **Rationale:** Static portfolios without a backend must never fake "Message Sent!" states. This provides real utility, prevents form abuse, exposes zero API keys, and clearly communicates how the message is delivered.

## ADR-06: Single-Page Editorial Architecture Without Unnecessary Router Overhead
- **Decision:** Keep the portfolio as a cohesive, semantic single-page application with hash-section navigation (`#home`, `#about`, `#experience`, `#projects`, `#skills`, `#education`, `#contact`) and accessible modals for Project Case Studies and Certification details, plus SPA fallback configs (`public/_redirects`, `public/.htaccess`) for hosting resilience.
- **Rationale:** Avoids unnecessary `react-router` bundle overhead while delivering smooth anchor navigation, active section tracking, and zero broken routes.
