# Quality Assurance & Verification Report

- **Project:** Sabrian Eka Putra (Rian) — Ultimate Personal Portfolio (`sabrian-portfolio`)
- **Verification Date:** 2026-11-28
- **Build Under Test:** Next.js `16.4.6` (Turbopack), React `19.3.1`, Tailwind CSS `4.3.5`, TypeScript `5.9.3`

---

## 1. Executive Verification Summary

| Test | Result | Evidence |
|---|---|---|
| **Production build** | **PASS** | `pnpm build` succeeded (`Compiled successfully in 3.4s`; 7 App Router routes + `Proxy (Middleware)` built cleanly) |
| **TypeScript** | **PASS** | `pnpm typecheck` (`tsc --noEmit`) exited with code `0` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| **ESLint** | **PASS** | `pnpm lint` (`eslint .`) exited with code `0` (**0 errors, 0 warnings**) |
| **Playwright E2E** | **PASS (11/11)** | `pnpm test:e2e` against `pnpm start`: 11/11 passed in 41.8s with **0 console errors**, **0 uncaught page errors**, and **0 HTTP 404/4xx/5xx requests** |
| **Accessibility (WCAG 2.2 AA)** | **PASS (0 violations)** | `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) passed on `1440px` desktop & `390px` mobile; Lighthouse Accessibility **100** (desktop & mobile) |
| **Performance (Lighthouse)** | **Desktop 100 / Mobile 86** | Desktop: `100` (`FCP 0.5s`, `LCP 0.5s`, `CLS 0`, `TBT 50ms`, `SI 0.9s`); Mobile: `86` (`FCP 1.5s`, `LCP 1.5s`, `CLS 0`, `TBT 540ms`, `SI 1.5s`) |
| **Best Practices & SEO (Lighthouse)** | **PASS (100 / 100)** | Desktop & Mobile both scored **100** Best Practices and **100** SEO; verified `robots.txt`, `sitemap.xml`, canonical URL, Open Graph PNG, and Schema.org `Person` JSON-LD |
| **Security Headers & CSP** | **PASS** | Rotating per-request cryptographic nonce CSP (`'strict-dynamic'`, zero `'unsafe-eval'`, zero `'unsafe-inline'` in `script-src`), `frame-ancestors 'none'`, `nosniff`, `DENY`, `Permissions-Policy`, `COOP`, `CORP` |
| **Responsive & Footer Boundary** | **PASS (5/5 viewports)** | Verified `scrollWidth <= clientWidth` at `1920px`, `1366px`, `768px`, `390px`, and `360px`; confirmed zero trailing whitespace below `<footer>` (`|docHeight - footerBottom| <= 2px`); verified `prefers-reduced-motion: reduce` |

---

## 2. Issues Found & Resolved During Visual + Automated QA

1. **WCAG 2.1 Level AA Contrast Fixes (`axe-core`):**
   - Inactive tab index numerals (`02`–`06`) in `ExpertiseSection` originally used `--muted-grey` (`#707989`) on `#161d2b` (`3.84:1`). Updated to `--ink-on-dark-muted` (`#A6B0C2`) for `>= 7.5:1` contrast.
   - Light-surface `MediaSlot` placeholders (`#ECEEF2`) and `LanguagesSection` badges using `#4263EB` (`4.28:1`) were adjusted to `#2D4BD6` (`>= 5.4:1` contrast), yielding **0 `axe-core` violations** across both desktop and mobile.
2. **Word Spacing in `TextReveal` (Caught via Screenshot Inspection):**
   - `desktop-1920-full.png` revealed collapsed inter-word whitespace inside `inline-block overflow-hidden` wrappers in `TextReveal`. Replaced collapsed JSX spaces with `mr-[0.26em] last:mr-0` so words space naturally while remaining individually masked and selectable.
3. **Scroll-Jump Reveal Safety (`Reveal`, `TextReveal`, `ImageReveal`, `LineDraw`):**
   - Added passive scroll fallback checks (`rect.top <= window.innerHeight`) alongside `IntersectionObserver` so jumping directly via anchor links (`#contact`, `#certificates`) never leaves intermediate sections hidden.
4. **Lightbox Framing (`lightbox-desktop.png`):**
   - Constrained Lightbox media stage to `aspect-[16/9] max-h-[45vh]` so long certificate titles (such as Certificate 01) and Prev/Next navigation buttons stay comfortably visible inside `768px`-tall laptop screens.
5. **Hero Entrance Pacing & `next/image` Optimization:**
   - Tightened Hero 8-beat animation delays so primary CTAs settle smoothly (~320ms–740ms), and migrated `MediaSlot` active images to `next/image` (`fill` + responsive `sizes`) eliminating ESLint's `@next/next/no-img-element` warning.

---

## 3. Captured Screenshots (`docs/qa/screenshots/`)

- `desktop-1920.png` & `desktop-1920-full.png`
- `laptop-1366.png`
- `tablet-768.png`
- `mobile-390.png`, `mobile-390-full.png` & `mobile-390-menu.png`
- `mobile-360.png`
- `lightbox-desktop.png`
