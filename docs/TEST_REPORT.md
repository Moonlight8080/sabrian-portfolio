# Test Report — `sabrian-portfolio` (v2.0.0)

**Date:** 2026-12-14  
**Build Target Tested:** Static `dist/` served via `vite preview --host 127.0.0.1 --port 4173`  
**Browser:** Google Chrome (via Playwright `channel: "chrome"`)

---

## Summary Matrix

| Suite | Command | Status | Actual Evidence |
| :--- | :--- | :--- | :--- |
| TypeScript Strict Check | `pnpm typecheck` | **PASS** | `tsc --noEmit` exited `0` (0 errors) |
| ESLint Check | `pnpm lint` | **PASS** | `eslint .` exited `0` (0 errors, 0 warnings) |
| Vitest Unit & Component Tests | `pnpm test:unit` | **PASS** | 3 test files passed, 5/5 tests passed (`i18n`, `theme`, `contact`) |
| Production Static Build | `npm run build` | **PASS** | `vite build` completed in `963ms`; `dist/index.html` (3.82 kB), CSS (6.63 kB gzip), JS (104.82 kB gzip), `SOURCE_MAPS: 0` |
| Playwright E2E, Responsive & WCAG 2.2 AA | `pnpm test:e2e` | **PASS** | 4/4 tests passed in `25.2s` against `dist/` |
| Production Dependency Audit | `pnpm audit --prod` | **PASS** | `No known vulnerabilities found` |

---

## Verified Test Coverage Details

### 1. Unit & Component Tests (`pnpm test:unit`)
- `src/__tests__/i18n.test.tsx`: Verifies structural parity between English (`en`) and Bahasa Indonesia (`id`) dictionaries (7 experiences, 4 metrics, 5 projects, 6 skill groups, 9 certifications) and live switching + `localStorage` persistence.
- `src/__tests__/theme.test.tsx`: Verifies Light/Dark theme toggling, `data-theme` DOM attribute update, and `localStorage` persistence.
- `src/__tests__/contact.test.tsx`: Verifies empty-field validation errors (`role="alert"`), plain-text angle-bracket sanitization (`<script>` stripped), and honest non-delivery explanation.

### 2. E2E, Responsive & Accessibility (`pnpm test:e2e`)
- **Zero Errors & Broken Assets:** 0 console errors, 0 uncaught page errors, 0 failed network requests, 0 broken images after scrolling all lazy images into view.
- **WCAG 2.2 AA (`@axe-core/playwright`):** 0 violations in **Light Mode** AND 0 violations in **Dark Mode** (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`).
- **Persistence:** Dark Mode (`data-theme="dark"`) and Bahasa Indonesia (`lang="id"`) persisted cleanly across full page reload.
- **Interactive Controls:** Project Case Study modal (open + Escape close), Certification detail modal (open + Escape close), Contact validation + sanitized inquiry brief composer, and Mobile navigation drawer open/close all verified.
- **Responsive Overflow:** `scrollWidth <= innerWidth` verified across `360×800`, `390×844`, `430×932`, `768×1024`, `1280×800`, and `1920×1080` in English, plus `390×844` and `360×800` in Bahasa Indonesia + Dark Mode.
