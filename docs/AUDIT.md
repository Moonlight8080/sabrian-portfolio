# Repository Audit — `sabrian-portfolio`

**Audit Date:** 2026-12-14  
**Baseline Checkpoint Commit:** `4815e9d` (`chore: checkpoint pre-vite-react-rebuild`)  
**Workspace:** `C:\Users\Sabrian Eka Putra\sabrian-portfolio`  
**Toolchain Observed:** Node `v26.13.0`, `pnpm` `12.23.0`, `npm` `11.20.0`, Git `2.56.1`, Google Chrome installed locally, WSL2 not installed.

---

## 1. Existing Architecture Summary

| Aspect | Existing State (Pre-Rebuild) |
| :--- | :--- |
| Framework | Next.js `16.4.6` (App Router, SSR runtime) + React `19.3.1` |
| Styling | Tailwind CSS `4.3.5` via `@tailwindcss/postcss` |
| 3D / Visuals | `three@0.187.0` (`hero-3d-canvas.tsx`, `hero-3d-stage.tsx`) |
| Theme Support | Fixed dark/light alternating sections; **no user-controlled Light / Dark mode switcher** |
| Localization | English-only (`src/content/profile.ts`); **no Bahasa Indonesia (`id`) / English (`en`) switcher** |
| Profile Visual | 3D geometric WebGL canvas in Hero; **no replaceable male professional portrait placeholder** |
| Build Output | `.next/` SSR build (requires Node.js server; not a portable static `dist/` folder) |
| Server-Only Code | `src/proxy.ts` (CSP nonce headers), `src/lib/assets.ts` (`node:fs` filesystem scanning), `src/app/opengraph-image.tsx` |
| Testing | Playwright E2E (`tests/portfolio.spec.ts`) + `@axe-core/playwright`; **no unit/component test runner** |

---

## 2. Preserved Verified Assets

1. **Self-Hosted WOFF2 Fonts** (`src/app/fonts/` → to be moved to `public/fonts/`):
   - `space-grotesk-latin.woff2`
   - `instrument-serif-regular.woff2`
   - `instrument-serif-italic.woff2`
   - `plus-jakarta-sans-latin.woff2`
2. **Verified Local Editorial Photography** (`public/assets/editorial/`):
   - `workspace-minimal.webp`
   - `data-analytics.webp`
   - `architecture-systems.webp`
   - `tech-infrastructure.webp`
   - `operations-office.webp`
   - `campus-architecture.webp`
3. **Verified Factual Research & Content** (`docs/research/`):
   - `PROFILE-RESEARCH.md`, `VERIFIED-FACTS.md`, `PROFILE-GAPS.md`
   - Exact verified career timeline (7 roles), 4 verified metrics, 5 verified projects, 6 skill groups, UIN Raden Intan Lampung education, 2 leadership roles, and 9 certifications.

---

## 3. Identified Problems & Gaps

1. **Hosting Friction:** Next.js 16 SSR emits `.next/` and requires a Node.js runtime, conflicting with the target requirement of `npm run build` producing a self-contained `dist/` folder deployable to shared/static hosting (cPanel, Netlify, Cloudflare Pages, Vercel).
2. **Missing Dual Theme System:** No Light Mode / Dark Mode toggle, no system preference detection, no zero-FOUC initialization, and no `localStorage` persistence.
3. **Missing Bilingual i18n:** No Bahasa Indonesia (`id`) / English (`en`) language switching, no structured translation dictionary, and no dynamic `<html lang>` / `<title>` / `<meta description>` updates.
4. **3D Hero Weight & Positioning:** `three@0.187.0` adds unnecessary bundle/GPU overhead and replaces a grounded human editorial presence. The rebuild replaces the 3D hero with a legal, natural, modern professional male placeholder portrait stored locally and cleanly swappable.
5. **Contact Experience:** Needs a validated, honest contact inquiry workflow (sanitized brief generator + copy-to-clipboard + LinkedIn handoff + optional `VITE_CONTACT_EMAIL` `mailto:`) that never fakes server delivery.
6. **Career Timeline Integrity:** Supplied CV notes a "Career Transition" (`Oct 2024 – Oct 2025`) overlapping `TOMORO COFFEE` (`Oct 2024 – Oct 2025`). Kept out of the main timeline and documented in `docs/PROJECT_CONTEXT.md` and `docs/KNOWN_ISSUES.md`.
