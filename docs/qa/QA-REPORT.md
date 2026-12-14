# Quality Assurance, Performance & Security Report

- **Project:** Sabrian Eka Putra (Rian) — Portfolio Evolution (`sabrian-portfolio`)
- **Verification Date:** 2026-11-28
- **Stack:** Next.js `16.4.6` (Turbopack), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5`, Three.js `0.187.0`

---

## 1. Verification Matrix

| Check | Result | Measured Evidence |
|---|---|---|
| **TypeScript (`pnpm typecheck`)** | **PASS** | `tsc --noEmit` exited with code `0` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| **ESLint (`pnpm lint`)** | **PASS** | `eslint .` exited with code `0` (**0 errors, 0 warnings**) |
| **Production Build (`pnpm build`)** | **PASS** | `next build` compiled cleanly in `1109ms` across 7 routes + `Proxy (Middleware)`; `productionBrowserSourceMaps: false` |
| **Dependency Audit (`pnpm audit --prod`)** | **PASS** | `No known vulnerabilities found` (including `three@0.187.0`) |
| **Playwright E2E (`pnpm test:e2e`)** | **PASS (15/15)** | **0 console errors**, **0 uncaught page errors**, **0 HTTP 4xx/5xx**, all `<img>` verified (`complete && naturalWidth > 0`), 3D Hero WebGL + fallback verified, Skills/Career/5 Projects/9 Certificates/Modals/Reduced-Motion/Footer boundary verified |
| **Accessibility (WCAG 2.2 AA)** | **PASS (0 violations)** | `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) returned **0 violations** on Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`) |
| **Responsive (10 Viewports)** | **PASS (10/10)** | Zero horizontal overflow (`scrollWidth <= clientWidth`) at `360x800`, `375x812`, `390x844`, `430x932`, `768x1024`, `820x1180`, `1024x768`, `1280x800`, `1440x900`, `1920x1080` |
| **Lighthouse Desktop** | **100 / 100 / 100 / 100** | Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100** (`FCP 0.3s`, `LCP 0.3s`, `CLS 0`, `TBT 60ms`, `Max Potential FID 80ms`, `SI 0.6s`) |
| **Lighthouse Mobile** | **99 / 100 / 100 / 100** | Performance **99**, Accessibility **100**, Best Practices **100**, SEO **100** (`FCP 1.0s`, `LCP 1.0s`, `CLS 0`, `TBT 140ms`, `SI 1.0s`) |

---

## 2. Refinements Caught & Fixed During QA

1. **Replaced Singapore graduation stock photo:** Swapped initial `campus-architecture.webp` (which depicted Singapore skyline) for clean library architecture (`photo-1507842217343-583bb7270b66`) before final verification.
2. **WCAG 2.5.3 Label-in-Name on Certificate Cards:** Removed overriding `aria-label` from certificate index buttons in `EducationLeadershipSection` so visible text and accessible name match.
3. **WCAG AA Contrast on Cobalt Buttons & Contact LinkedIn Card:** Adjusted primary cobalt button surface (`#2D4BD6` with `#FFFFFF` text) so small uppercase labels and handles achieve `>= 6.2:1` contrast (0 `axe-core` violations across desktop, tablet, and mobile).
4. **Mobile Performance Boost (`86 -> 99`):** Deferred Three.js WebGL mounting (`ssr: false`, `requestIdleCallback`, desktop/tablet `>= 768px` only with CSS 3D isometric fallback on compact mobile) and reduced unnecessary hydration wrappers, lifting Mobile Lighthouse Performance from `86` to **`99`** (`TBT 140ms`, `LCP 1.0s`, `CLS 0`).
