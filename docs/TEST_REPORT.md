# Test Report — `sabrian-portfolio` (Visual Overhaul)

**Date:** 2026-12-15  
**Build Target Tested:** Static `dist/` served via `vite preview --host 127.0.0.1 --port 4173`  
**Browser:** Google Chrome (via Playwright `channel: "chrome"`)

---

## Summary Matrix

| Suite | Command | Status | Actual Evidence |
| :--- | :--- | :--- | :--- |
| TypeScript Strict Check | `pnpm typecheck` | **PASS** | `tsc --noEmit` exited `0` (0 errors) |
| ESLint Check | `pnpm lint` | **PASS** | `eslint .` exited `0` (0 errors, 0 warnings) |
| Vitest Unit & Component Tests | `pnpm test:unit` | **PASS** | 4 test files passed, 8/8 tests passed (`i18n`, `theme`, `contact`, `skills-certs`) |
| Production Static Build | `pnpm build` | **PASS** | `vite build` completed in `1.12s`; `dist/index.html` (3.82 kB), CSS (7.32 kB gzip), JS (112.01 kB gzip), `SOURCE_MAPS: 0` |
| Playwright E2E, Responsive & WCAG 2.2 AA | `pnpm test:e2e` | **PASS** | 4/4 tests passed in `27.0s` against `dist/` |
| Production Dependency Audit | `pnpm audit --prod` | **PASS** | `No known vulnerabilities found` |

---

## Verified Coverage Details
- **Real Assets & Portrait (`17+` images):** Sabrian's real studio portrait (`1000001407.png` + `35.6 KB` WebP companion), BPS Lampung portal screenshot, BPS FASIH screenshot (`object-contain`), Berkah Jaya Furniture analytics image, UIN Raden Intan Lampung official crest (`logo uin.jpg` `object-contain`), and all **10 real certificate scans** loaded with `complete && naturalWidth > 0` and 0 broken images.
- **Hero Framing:** Verified `<h1>` starts cleanly above the fold (`y < 260px` at `1440×900`) with zero head/hand clipping and zero excessive top gap.
- **Skills Brand Logos & Filters:** Authentic SVG brand/system icons rendered across all 6 domains; interactive category filtering (`All Domains` + `01`–`06`) verified; zero ellipsis truncation.
- **Certificate Gallery & Lightbox Modal:** 10 visual certificate cards + 2 clearly labeled `"Document scan not yet uploaded"` text records; full-resolution modal opens cleanly, fits without clipping, and closes via `Escape` and close button.
- **WCAG 2.2 AA (`@axe-core/playwright`):** 0 violations in **Light Mode** and 0 violations in **Dark Mode**.
- **Responsive Overflow:** `scrollWidth <= innerWidth` verified across `360px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px` in EN & ID.
