# AGENTS.md — Repository Engineering Guidelines (`sabrian-portfolio`)

## Project Overview
- **Owner:** Sabrian Eka Putra (Rian)
- **Stack:** React 19 + TypeScript (strict) + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`)
- **Build Target:** Pure static `dist/` folder for shared/static hosting (`npm run build` / `pnpm build`).

## Non-Negotiable Rules
1. **Factual Integrity:** Never invent career dates, job titles, metrics, clients, GPA, honors, email addresses, or phone numbers. Canonical facts live in `docs/PROJECT_CONTEXT.md` and `src/data/portfolioData.ts`.
2. **Honest Contact UX:** Never display a fake "Message sent!" confirmation when no backend exists. Contact form composes a sanitized brief for LinkedIn / optional `VITE_CONTACT_EMAIL` `mailto:`.
3. **100% Bilingual Parity:** Every user-facing string must exist in both `src/i18n/en.ts` and `src/i18n/id.ts`, enforced by `src/i18n/types.ts`.
4. **Dual Theme Contrast:** Every component must use semantic CSS variables from `src/styles/tokens.css` and maintain WCAG 2.2 AA contrast (`>= 4.5:1` text, `>= 3:1` UI) in both Light Mode and Dark Mode.
5. **Replaceable Portrait:** Keep portrait path and placeholder status centralized in `src/data/profileConfig.ts` pointing to `/assets/profile/profile-active.webp`.
6. **Security:** Never use `dangerouslySetInnerHTML`, never store secrets or API keys in source, validate external links (`https:` / `mailto:`), and never commit `.env.local` or `dist/`.
7. **Verification Before Commit:** Always run `pnpm typecheck`, `pnpm lint`, `pnpm test:unit`, `npm run build`, and `pnpm test:e2e`.
