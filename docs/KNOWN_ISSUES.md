# Known Issues & Open Items — `sabrian-portfolio`

**Last Updated:** 2026-12-14

---

## 1. Content / Data Items (Awaiting Owner Input)
1. **Temporary Portrait Placeholder:** `public/assets/profile/profile-active.webp` currently displays a legally licensed Unsplash male portrait placeholder (`photo-1531427186611-ecfd6d936c79`) with `isPlaceholder: true` in `src/data/profileConfig.ts`. Replace this file with Sabrian's real photograph and set `isPlaceholder: false` when ready.
2. **Career Transition Date Overlap (CV Integrity Flag):** One supplied CV section lists a "Career Transition" period (`Oct 2024 – Oct 2025`), which overlaps directly with `TOMORO COFFEE` (`Oct 2024 – Oct 2025`). No separate career-break item is rendered in the timeline until Sabrian confirms the intended dates.
3. **Optional Public Contact Email:** `VITE_CONTACT_EMAIL` is intentionally left empty in `.env.example` so no unverified email address is published. LinkedIn (`https://www.linkedin.com/in/sabrianeka`) is the primary verified contact channel.
4. **Canonical Site URL / Sitemap Domain:** `public/sitemap.xml` uses relative `/` because no custom production domain has been purchased/configured yet. Update `VITE_SITE_URL` and `public/sitemap.xml` once a live domain is assigned.

## 2. Environment / Tooling Notes
1. **`ai-memory` Live MCP Activation:** `ai-memory 3.7.5` is installed, running locally on `127.0.0.1:49374` (`healthz: ok`), and wired into `~/.gemini/config/mcp_config.json` and `hooks.json`. Restart `antigravity-cli` to activate live MCP tools and session capture in new conversations.
2. **Dev-Only Subdependency Warning:** `pnpm install` logs a deprecation notice for transitive `jsdom` subdependency `whatwg-encoding@3.1.1` (dev/test-only; never bundled into `dist/`).
