# Acceptance Criteria — `sabrian-portfolio` Rebuild

| ID | Criterion | Verification Method |
| :--- | :--- | :--- |
| AC-01 | Phase 0 & 1 docs complete (`AUDIT`, `TECH_RESEARCH`, `TECH_DECISIONS`, `PRD`, `PROJECT_CONTEXT`, `IMPLEMENTATION_PLAN`, `DESIGN_SYSTEM`, `ACCEPTANCE_CRITERIA`, `AGENTS.md`) | File presence & review |
| AC-02 | `ai-memory` evaluated, installed natively if compatible, verified, documented in `docs/AI_MEMORY_SETUP.md`, and excluded from portfolio `dist/` | CLI output + `dist/` check |
| AC-03 | Clean React 19 + TypeScript + Vite static architecture; `npm run build` outputs `dist/` | `npm run build` exit 0 + `dist/` listing |
| AC-04 | 3D hero removed and replaced with local, legal male professional placeholder portrait replaceable via `public/assets/profile/profile-active.webp` | Visual + DOM + `profileConfig.ts` check |
| AC-05 | Light Mode & Dark Mode independently styled, zero FOUC, system preference fallback, persisted in `localStorage` | Vitest + Playwright reload test |
| AC-06 | Bahasa Indonesia (`id`) & English (`en`) 100% translated, persisted in `localStorage`, updates `<html lang>`, `<title>`, `<meta description>` | TypeScript parity + Vitest + Playwright |
| AC-07 | All interactive features work (nav active state, mobile menu, project filter + modal, skill tabs, career expand/collapse, cert modal, honest validated contact brief, back-to-top) | Vitest + Playwright E2E |
| AC-08 | Zero horizontal overflow across `360px`, `390px`, `430px`, `768px`, `1280px`, `1440px`, `1920px` in both ID and EN | Playwright responsive suite |
| AC-09 | Zero WCAG 2.2 AA `axe-core` violations in BOTH Light and Dark modes | `@axe-core/playwright` |
| AC-10 | Zero console errors, zero page errors, zero broken images | Playwright browser checks |
| AC-11 | TypeScript check, ESLint, unit tests, E2E tests, and dependency audit executed and documented honestly | `docs/TEST_REPORT.md` |
| AC-12 | Security review completed (`docs/SECURITY_REVIEW.md`); zero secrets, zero source maps in `dist/`, safe external links | Static scan + `dist/` check + `pnpm audit` |
| AC-13 | Beginner-friendly deployment guide (`docs/DEPLOYMENT.md`), `README.md`, and `docs/KNOWN_ISSUES.md` updated | Documentation review |
| AC-14 | Clean Conventional Commit(s) created; unrelated projects untouched; no remote force-push | `git log` + `git status` |
