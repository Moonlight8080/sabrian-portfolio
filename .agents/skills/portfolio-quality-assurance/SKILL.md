---
name: portfolio-quality-assurance
description: >-
  Run functional, responsive, WCAG 2.2 AA accessibility, visual regression,
  Lighthouse performance, SEO, and HTTP security header verification before
  releasing changes to Sabrian Eka Putra's portfolio.
---

# Portfolio Quality Assurance Skill

Use this skill to verify production readiness after implementation or visual refinement.

## Verification Pipeline

1. **Static Verification**:
   - `pnpm exec tsc --noEmit` (zero TypeScript errors).
   - `pnpm lint` (zero ESLint warnings/errors).
   - `pnpm build` (clean production Next.js App Router build).
2. **Dependency & Header Audit**:
   - `pnpm audit --prod` (record exact output in `docs/security/DEPENDENCY-AUDIT.md`).
   - Start production server (`pnpm start`) and inspect real HTTP response headers on `/`, `/robots.txt`, and `/sitemap.xml`.
3. **Functional & Responsive Browser Testing (Playwright)**:
   - Test across `1440x900` (desktop), `1280x800` (laptop), `768x1024` (tablet), `390x844` (mobile), and `360x800` (compact mobile).
   - Verify zero console errors, zero uncaught page errors, zero horizontal overflow (`scrollWidth <= clientWidth`), working section navigation, active-section indicator, mobile drawer toggle/close, case-study detail toggle/expansion, back-to-top link, and verified external LinkedIn/Jobstreet/YouTube links (`rel="noopener noreferrer"`).
   - Capture real full-page and viewport screenshots into `docs/qa/screenshots/` and inspect them visually.
4. **Accessibility Verification (WCAG 2.2 AA)**:
   - Run `@axe-core/playwright` against desktop and mobile viewports (0 critical/serious violations).
   - Verify skip-to-content link, keyboard tab order, visible focus outlines, logical `h1 -> h2 -> h3` heading hierarchy, landmarks (`header`, `nav`, `main`, `footer`), and `prefers-reduced-motion` support.
5. **Performance & SEO Audit (Lighthouse)**:
   - Run Lighthouse against the production build (`pnpm start`) for Performance, Accessibility, Best Practices, and SEO.
   - Verify canonical URL, Open Graph tags, Twitter card, Schema.org `Person` JSON-LD, `robots.txt`, and `sitemap.xml`.
6. **Visual Refinement Cycle**:
   - Review captured screenshots critically for spacing rhythm, typography contrast, hierarchy, and mobile usability.
   - Perform at least one deliberate refinement pass, rebuild, and re-run affected tests.
   - Record all actual commands, scores, and evidence in `docs/qa/QA-REPORT.md`.
