# Implementation Plan — `sabrian-portfolio` Rebuild

## Phase 0 — Audit & Baseline (Completed)
- Git checkpoint created (`4815e9d`).
- Existing codebase, dependencies, assets, and toolchain audited (`docs/AUDIT.md`, `docs/TECH_RESEARCH.md`, `docs/TECH_DECISIONS.md`).

## Phase 1 — PRD & Governance Docs (Completed)
- Created `docs/PRD.md`, `docs/PROJECT_CONTEXT.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/DESIGN_SYSTEM.md`, `docs/ACCEPTANCE_CRITERIA.md`, `AGENTS.md`.

## Phase 2 — `ai-memory` Installation & Verification
- Download official `v3.7.4` `install.ps1` + `install.ps1.sha256` from `github.com/akitaonrails/ai-memory`.
- Verify SHA-256 hash prior to execution.
- Install natively on Windows (WSL2 not installed), run `ai-memory setup --yes --agent antigravity-cli`, verify binary, localhost-only binding, and CLI operation.
- Document honestly in `docs/AI_MEMORY_SETUP.md` (including session restart requirement for live MCP tools).

## Phase 3 & 4 — Asset Preparation & React + Vite Migration
- Preserve 4 self-hosted `.woff2` fonts by moving `src/app/fonts/` → `public/fonts/`.
- Save verified Unsplash male placeholder portrait (`photo-1531427186611-ecfd6d936c79`) to `public/assets/profile/profile-active.webp`.
- Add static hosting files: `public/icon.svg`, `public/robots.txt`, `public/sitemap.xml`, `public/_redirects`, `public/.htaccess`.
- Remove Next.js 16 & Three.js files (`next.config.ts`, `next-env.d.ts`, `postcss.config.mjs`, `src/app/`, `src/proxy.ts`, `src/lib/assets.ts`, old components).
- Configure `package.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.mjs`, `playwright.config.ts`, `index.html` (with zero-FOUC theme/lang script + SEO/JSON-LD), `.gitignore`, `.env.example`.

## Phase 5 & 6 — Design System, Dual Theme, ID/EN i18n & Editorial Sections
- Build `src/styles/fonts.css`, `src/styles/tokens.css`, `src/styles/index.css`.
- Build `ThemeContext` (Light/Dark + `localStorage` + system preference) and `LanguageContext` (ID/EN + `localStorage` + `<html lang>`/`<title>`/`<meta description>`).
- Build compile-time-checked `src/i18n/{types,en,id,index}.ts` and `src/data/{profileConfig,portfolioData}.ts`.
- Build modular layout, UI primitives, and all 7 sections: Hero, About, Experience, Projects (with filter + case study modal), Skills (interactive domain switcher), Education + Leadership + 9 Certifications (with detail modal), Contact (honest validated inquiry composer), Footer + Back-to-top.

## Phase 7 — Automated Testing & Visual QA
- Vitest unit tests (`i18n`, `theme`, `contact`) via `pnpm test:unit`.
- Playwright E2E + responsive + WCAG 2.2 AA `axe-core` tests against `dist/` via `vite preview` (`360px` to `1920px`, Light & Dark, ID & EN).
- Visual screenshot inspection of desktop, tablet, and mobile in both themes and languages.
- Document in `docs/TEST_REPORT.md` and `docs/KNOWN_ISSUES.md`.

## Phase 8 & 9 — Security Review & Deployment Docs
- Run `pnpm audit`, verify zero source maps in `dist/`, zero secrets, safe external links, and static headers.
- Write `docs/SECURITY_REVIEW.md`, `docs/DEPLOYMENT.md`, `docs/ENVIRONMENT.md`, update `ASSET_GUIDE.md` and `README.md`.

## Phase 10 — Final Verification & Git Commit
- Re-run `pnpm typecheck`, `pnpm lint`, `pnpm test:unit`, `npm run build`, `pnpm test:e2e`.
- Review `git status` and `git diff --stat`, create clean Conventional Commit(s) without pushing to remote.
