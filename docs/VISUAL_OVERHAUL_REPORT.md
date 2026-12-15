# Visual Overhaul Report — `sabrian-portfolio`

**Date:** 2026-12-15  
**Overhaul Commit:** `f4baeb9e342d1b0ea0ddadb34fc1c3c3fcd7ca3c`  
**Architecture Preserved:** React 19 + TypeScript (strict) + Vite 8 + Tailwind CSS v4  
**Primary Visual Reference:** `https://latasyaportfolio.vercel.app/` *(Note: `pramudyadji.com` and `galuhgumelar.my.id` presented automated anti-bot browser challenges and were not bypassed.)*

---

## 1. What Was Wrong (Before Overhaul)
1. **Hero Top Dead Space & Cropping:** Sticky header (`~69px`) combined with `py-14 sm:py-20 lg:py-24` (`96px` top padding) created `165px+` of empty top air, pushing CTAs and the lower portrait toward the bottom fold on desktop/laptops. `profileConfig.ts` still pointed to deleted `profile-active.webp` (`isPlaceholder: true`) with `object-top` instead of Sabrian's real studio photo `1000001407.png`.
2. **Broken Asset References & Uncropped/Distorted Media:** Deleting old placeholders left 4 broken paths (`profile-active.webp`, `data-analytics.webp`, `architecture-systems.webp`, `campus-architecture.webp`). Furthermore, `1000001407.png` was `2.74 MB` uncompressed, `Economic Census 2026 SE2026 Field Data Digitization.png` (`2.12:1`) would clip its `Fasih` logo under `object-cover`, and `logo uin.jpg` (`554×554` square crest) would clip under `object-cover` banner sizing.
3. **Text-Only Skills Section (`04 / Skills & Expertise`):** Displayed plain text rows with zero recognizable technology or tool logos.
4. **Text-Only Credentials Section (`09 / Verified Credentials`):** Displayed 9 text-only cards instead of the 10 real certificate scans Sabrian uploaded, and carried a filename-induced inaccuracy (`TOAFL` instead of the actual `English Proficiency Test / Equivalent TOEFL 510` dated `2/3/2025`).

---

## 2. What Was Redesigned
1. **Hero Section (`src/sections/HeroSection.tsx`):**
   - Tightened editorial top spacing (`pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16`) so identity, role, real portrait, and all 3 CTAs (`Explore Projects`, `Career Journey`, `LinkedIn`) sit cleanly above the fold (`<h1>` starts at `y < 260px` on `1440×900`).
   - Replaced placeholder portrait with Sabrian's real formal studio portrait (`1000001407.png` + `35.6 KB` optimized WebP companion `1000001407-opt.webp`, **98.7% smaller** via `<picture>`) framed at `aspect-[4/5] object-cover object-[50%_24%]` so hair, face, shoulders, navy suit, wristwatch, and clasped hands render with zero unintended cropping.
2. **Visual Skills & Technology Logos (`src/components/ui/SkillIcon.tsx`, `src/sections/SkillsSection.tsx`):**
   - Created an authentic inline SVG brand & system icon library (Excel, Google Sheets, Looker Studio, Power BI, SQL, MySQL, PostgreSQL, SQL Server, Python, HTML5/CSS3, Microsoft Office, Google Workspace, Notion, GitHub, Figma + cohesive Lucide operational icons — zero emojis, zero fake percentage bars).
   - Added interactive domain filter pills (`All Domains` + `01`–`06` numbered panels) and ensured multi-line skill titles wrap cleanly with zero ellipsis truncation.
3. **Visual Certificate Archive & Lightbox (`src/sections/EducationSection.tsx`, `src/components/ui/Modal.tsx`):**
   - Redesigned into `06 / Credentials — Professional Certifications` (`#credentials`) featuring all **10 real uploaded certificate scans** inside uncropped `aspect-[1.42/1]` matted `object-contain` cards, full OCR-verified dates, credential IDs, and direct Dicoding verification links (`https://www.dicoding.com/certificates/...`).
   - Added a wide full-resolution lightbox preview modal (`max-h-[54vh]` uncropped image, summary, issued date, credential ID, verify link, `Escape` close, keyboard focus management).
   - Preserved the 2 additional verified credentials without uploaded scans (`BPS MOOC SE2026`, `Dicoding SQL`) in an explicit `"Document scan not yet uploaded"` section (never faking certificate graphics).
   - Mounted `logo uin.jpg` inside a crisp white `object-contain` institutional emblem frame in Education.
4. **Centralized Asset Manifest (`src/data/assetManifest.ts`):**
   - URI-encoded all paths with spaces, preserved untouched PNG masters, paired 3 large PNGs with non-destructive WebP companions, and rendered `Economic Census 2026 SE2026 Field Data Digitization.png` with `object-contain` so the `Fasih` logo and mobile showcase never clip.

---

## 3. QA & Visual Verification Evidence
- `pnpm typecheck`: **PASS** (0 errors)
- `pnpm lint`: **PASS** (0 errors, 0 warnings)
- `pnpm test:unit`: **PASS** (4 files, 8/8 tests — `i18n`, `theme`, `contact`, `skills-certs`)
- `pnpm build`: **PASS** (`vite build` in `1.12s`, `SOURCE_MAPS: 0`)
- `pnpm test:e2e`: **PASS** (4/4 tests — `17+` images decoded, 0 console/page/network errors, 0 horizontal overflow across `360px`–`1920px` EN & ID, 0 WCAG 2.2 AA `axe-core` violations in Light & Dark modes)
- **Visual QA Inspection (7/7 Fresh Screenshots PASS):**
  - `docs/qa/screenshots/light-desktop-1440.png`
  - `docs/qa/screenshots/dark-desktop-1440.png`
  - `docs/qa/screenshots/id-light-desktop.png`
  - `docs/qa/screenshots/light-mobile-390.png`
  - `docs/qa/screenshots/skills-desktop-1440.png` *(re-verified after removing ellipsis truncation)*
  - `docs/qa/screenshots/certs-gallery-1440.png`
  - `docs/qa/screenshots/cert-modal-1440.png` *(re-verified after tightening preview height to prevent bottom clipping)*

---

## 4. Live Vercel Hobby Free Deployment Verification (`https://sabrian-portfolio.vercel.app`)
- **Deployment ID:** `dpl_HpqPtCRNMxWsSRGVsNcAf26qba25` (`READY`, Vite cloud build `516ms`, Vercel Hobby Free `$0`)
- **Live Browser Verification (Chrome Desktop `1440×900` & Mobile `390×844`):**
  - Root `/` HTTP `200`, `<h1>` top `y = 248px` (clean above-the-fold fit)
  - `17/17` live images decoded (`brokenImages: []`), including Sabrian's real portrait (`1000001407-opt.webp`), BPS portal, BPS FASIH, BJF dashboard, UIN crest, and all 10 certificate scans
  - `26` Skills SVG brand/system icons rendered + interactive domain filter verified
  - Live certificate lightbox modal opens with full-resolution image & closes on `Escape`
  - Nested SPA route `/projects/bps-efiling-ppid` + `reload()` HTTP `200` (zero 404)
  - Dark Mode (`data-theme="dark"`) & Bahasa Indonesia (`lang="id"`) persisted across reload
  - `0` console errors, `0` page errors, `0` failed requests, `0` horizontal overflow on Desktop & Mobile
  - Live screenshots captured: `docs/qa/screenshots/vercel-live-desktop.png`, `docs/qa/screenshots/vercel-live-mobile.png`, `docs/qa/screenshots/vercel-live-certs.png`
