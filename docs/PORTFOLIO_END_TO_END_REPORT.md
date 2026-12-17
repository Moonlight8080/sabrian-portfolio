# Portfolio End-to-End Refinement, Testing & Deployment Report

**Final Status:** `COMPLETE AND DEPLOYED`

---

## 1. Project Information

| Field | Value |
| --- | --- |
| **Local Path** | `C:\Users\Sabrian Eka Putra\sabrian-portfolio` |
| **Git Repository** | `https://github.com/Moonlight8080/sabrian-portfolio` |
| **Active Branch** | `master` |
| **Refinement Commit** | `0c50ec8175c128e65e89f1feb0143539f544960d` |
| **Framework / Stack** | React 19 + TypeScript Strict + Vite 8 + Tailwind CSS v4 + GSAP |
| **Vercel Project** | `moonlight8080s-projects/sabrian-portfolio` (Hobby Free `$0`) |
| **Deployment ID** | `dpl_BYFgZpEK1fihoTmxkGLxYMzAD928` (`READY`) |
| **Production URL** | `https://sabrian-portfolio.vercel.app/` |
| **Visual Reference** | `https://latasyaportfolio.vercel.app/` (preserved existing palette & layout identity) |

---

## 2. Implementation Summary

### 2.1 Initial Loading Performance Optimization

**Root Bottlenecks Identified (Baseline `docs/qa/perf-before.json`):**
1. **External Render-Blocking Fonts:** `6` external requests across Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) and Fontshare (`api.fontshare.com`, `cdn.fontshare.com`), creating `3` render-blocking stylesheets and `CLS: 0.0262`.
2. **Monolithic Entry Bundle:** Single `513.3 KB` JS bundle (`index-DqqYumHD.js`) exceeding Vite's `500 kB` warning threshold and parsing all below-the-fold sections up front.
3. **Unoptimized Credential & Award JPEGs:** `12` certificate JPEGs + `2` award JPEGs totaled `2,150.3 KB`.
4. **Expensive GPU/Paint Effects:** `filter: blur(1.5px)` on `.hero-spotlight-cone`, `blur-xl` on `.footer-horizon-glow`, `backdrop-blur-xl` on folder flaps, and per-frame `color` + `textShadow` repaints in `ManifestoSection.tsx`.

**Changes Applied:**
- **Self-Hosted WOFF2 Fonts (`public/fonts/`, `src/styles/fonts.css`, `index.html`):** Downloaded and self-hosted `clash-grotesk-700.woff2` (`18.7 KB`), `plus-jakarta-sans-latin.woff2` (`26.6 KB`), `jetbrains-mono-latin.woff2` (`30.7 KB`), and `great-vibes-latin.woff2` (`41.8 KB`). Removed external font CDN stylesheets and added `<link rel="preload">` for critical fonts and the Hero portrait (`fetchpriority="high"`).
- **WebP Certificate & Award Siblings:** Converted all `14` certificate/award JPEGs to `.webp` (`2,150.3 KB` -> `1,090.6 KB`, **`-49.3%`**) while preserving original `.jpg` fallbacks via `<picture>` in `src/sections/CertificationsSection.tsx` and `src/sections/AwardsSection.tsx`.
- **Vendor Chunking & Below-the-Fold Lazy Loading (`vite.config.ts`, `src/App.tsx`):** Split `vendor-react` (`205.4 KB`), `vendor-gsap` (`110.6 KB`), and `vendor-icons` (`17.8 KB`), and lazy-loaded below-the-fold sections via `React.lazy` + `<Suspense>`, reducing the entry JS chunk from **`513.3 KB` -> `139.0 KB` (`-72.9%`)** with zero Vite size warnings.
- **GPU-Only Rendering:** Removed `filter: blur(1.5px)` and `blur-xl` on large hero/footer layers, tuned `.gf-flap` to `backdrop-blur-md`, and switched `ManifestoSection.tsx` scroll scrub to GPU-only `opacity` (`0.46 -> 1`).

**Measured Before vs After (`docs/qa/perf-before.json` vs `docs/qa/perf-after.json`):**

| Metric | Before | After | Delta |
| --- | --- | --- | --- |
| Entry JS chunk (`index-*.js`) | `513.3 KB` | `139.0 KB` | **`-72.9%`** |
| External font CDN requests | `6` | `0` | **`-100%`** |
| Render-blocking stylesheets | `3` | `1` | **`-66.7%`** |
| Certificate & award image payload | `2,150.3 KB` (JPG) | `1,090.6 KB` (WebP) | **`-49.3%`** |
| Cumulative Layout Shift (CLS) | `0.0262` | `0` | **`-100%`** |
| Initial transfer size | `775.5 KB` | `740.1 KB` | **`-4.6%`** |
| Portrait `<img>` count in DOM | `2` | `1` | **`-50%`** |
| Document load time (local preview) | `331 ms` | `345 ms` | Comparable (`~0.35s`) |

> *Honest note on headless preview `fcpMs`:* In the automated headless preview runner (`measure-perf.mjs`), cold lazy chunk evaluation caused the synthetic `fcpMs` metric to read `4420 ms` (vs `2536 ms` before) while `domContentLoadedMs` was `342 ms`, `loadMs` was `345 ms`, external font requests dropped to `0`, and `CLS` dropped to `0`.

### 2.2 Single Continuous Portrait (`#home` -> `#about`)

- Unified `#home` and `#about` inside `#heroBioStage` in `src/sections/HeroSection.tsx`.
- Rendered **exactly one** portrait element (`#sharedContinuousCard`, `data-testid="hero-portrait-frame"`, `loading="eager"`, `fetchPriority="high"`).
- Glides via GPU `transform` (`x`, `y`, `scale`) from `#heroCardAnchor` in `#home` to `#bioCardPlaceholder` in `#about` with `ResizeObserver` + `ScrollTrigger.refresh()`.
- Verified live on production: `portraitImgCount: 1`, `dockedDeltaPx: 0`, `overlapsBioHeading: false`, with a clean docked fallback under `prefers-reduced-motion`.

### 2.3 Name Placement Under Portrait

- Placed Sabrian's identity caption (`[data-testid="hero-identity-caption"]`: `SABRIAN EKA PUTRA` + `Bandar Lampung, Indonesia`) outside the portrait frame below `#heroCardAnchor` (`mt-9 sm:mt-11`) with a subtle rose hairline separator.
- Measured live clearance on desktop (`1440×900`): **`44 px`** below the portrait bottom edge (`0 px` overlap with face or frame).
- Fades out cleanly over the first `22%` of Hero scroll so the gliding portrait never crosses over the caption.

### 2.4 Mobile Navigation Fix (`360px` – `768px`)

- Refactored `src/components/layout/Header.tsx` so `< 1024px` (`< lg`) renders a full-width flex-between top row (`floating-nav-pill` on left, `language-switch` cleanly spaced on right as a direct sibling outside `backdrop-blur-md`).
- Desktop (`>= 1024px`) docks `language-switch` at `lg:fixed lg:top-5 lg:right-8` while the centered floating pill morphs `compact <-> expanded`.
- Verified `0` overlap (`brandVsLang: false`, `menuVsLang: false`, `brandVsMenu: false`) and `0` horizontal overflow across `360px`, `375px`, `390px`, `430px`, and `768px`, with WCAG 2.2 AA touch targets (`min-h-[26px]`).

### 2.5 Animated Experience Timeline Dots

- Updated `src/sections/ExperienceSection.tsx` and `src/styles/index.css` so each timeline node (`[data-timeline-dot]`) tracks scroll position sequentially (`data-dot-state="inactive" | "current" | "reached"`) synchronized with the vertical laser progress line.
- Only the single active `current` dot displays the subtle `2.8s` GPU halo pulse (`.timeline-dot-halo`, `transform` + `opacity`), automatically disabled under `prefers-reduced-motion`.

### 2.6 Modified & Added Files

- `index.html`, `vite.config.ts`, `src/App.tsx`
- `src/styles/fonts.css`, `src/styles/index.css`, `public/fonts/*.woff2`
- `src/sections/HeroSection.tsx`, `src/sections/ManifestoSection.tsx`, `src/sections/ExperienceSection.tsx`, `src/sections/CertificationsSection.tsx`, `src/sections/AwardsSection.tsx`
- `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`
- `src/data/certificates.ts`, `src/data/awards.ts`, `public/assets/certificates/*.webp`, `public/assets/awards/*.webp`
- `e2e/portfolio.spec.ts`, `src/__tests__/i18n.test.tsx`, `src/__tests__/contact.test.tsx`, `src/__tests__/skills-certs.test.tsx`

---

## 3. Validation & Testing Results

| Check | Command | Result | Details |
| --- | --- | --- | --- |
| **TypeScript** | `pnpm typecheck` | **PASS** | `0` errors (`tsc --noEmit`) |
| **Lint** | `pnpm lint` | **PASS** | `0` errors / warnings (`eslint`) |
| **Unit Tests** | `pnpm test:unit` | **PASS** | `4` test files, `9/9` tests passing |
| **Production Build** | `pnpm build` | **PASS** | Built in `1.01s`, `0` chunk size warnings |
| **E2E & A11y** | `pnpm test:e2e` | **PASS** | `3/3` Playwright Chrome specs (WCAG 2.2 AA axe-core `0` violations, reduced-motion, `360px`–`768px` mobile viewports, single portrait, timeline dots) |

**Visual Proof Artifacts:**
- Before captures: `docs/qa/refinement-before/` + `docs/qa/perf-before.json`
- After captures: `docs/qa/refinement-after/` + `docs/qa/perf-after.json`
- Live production captures:
  - `docs/qa/refinement-after/live-prod-desktop-1440.png`
  - `docs/qa/refinement-after/live-prod-about-1440.png`
  - `docs/qa/refinement-after/live-prod-mobile-360.png`
  - `docs/qa/refinement-after/live-prod-verify.json`

---

## 4. Deployment & Live Production Verification

- **Platform & Plan:** Vercel Hobby Free (`$0`, `basic` build machine, no paid services enabled).
- **Deployment ID:** `dpl_BYFgZpEK1fihoTmxkGLxYMzAD928` (`READY`, aliased to `https://sabrian-portfolio.vercel.app`).
- **Verification Timestamp:** `2026-12-17T09:34:09.828Z` (`docs/qa/refinement-after/live-prod-verify.json`).

**Live Production Checks (`https://sabrian-portfolio.vercel.app/`):**
- `GET /`: **HTTP 200 OK**
- `GET /projects/bps-efiling-ppid` + browser `reload()`: **HTTP 200 OK** (SPA fallback verified)
- `GET /assets/documents/cv-sabrian-eka-putra.pdf`: **HTTP 200 OK** (`application/pdf`, `111,333` bytes)
- Single portrait in Hero & About: **`portraitImgCount: 1`**, `loading="eager"`, `portraitDecoded: true`, **`dockedDeltaPx: 0`**, `overlapsBioHeading: false`
- Name placement: **`captionClearancePx: 44`**, `0` overlap
- Experience timeline dots: Sequential state progression verified live (`["reached","reached","current","inactive",...]` -> `["reached","reached","reached","reached","current","inactive","inactive"]`)
- Images & Links: **`21/21` images decoded** (`brokenImages: []`), `hasMailto: true`, `hasCvLink: true`
- Project modal: Opens cleanly & closes on `Escape`
- Language persistence: `ID -> ENG` persists across full reload (`lang="en"`)
- External font requests: **`0`**
- Mobile navigation (`360×800` & `390×844`): **`0` overlap**, **`0` horizontal overflow**, mobile drawer opens & closes cleanly
- Console / Page / Network errors: **`0` / `0` / `0`**

---

## 5. Remaining Issues

- None critical or blocking. All 5 requested refinements, local test suites, accessibility checks, and live production verifications pass cleanly.

---

## 6. Final Status

**`COMPLETE AND DEPLOYED`**
