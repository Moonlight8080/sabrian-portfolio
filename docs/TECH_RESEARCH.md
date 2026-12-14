# Technology Research — `sabrian-portfolio`

**Research Date:** 2026-12-14

---

## 1. Frontend Build & Framework Evaluation

| Candidate | Pros | Cons | Verdict |
| :--- | :--- | :--- | :--- |
| **React 19 + TypeScript + Vite 8** | Instant HMR, native ESM, first-class `@tailwindcss/vite` v4 plugin, zero server lock-in, emits clean static `dist/` folder directly compatible with cPanel/Apache/Netlify/Cloudflare Pages/Vercel. | No built-in SSR (unnecessary for a single-page personal portfolio with pre-rendered metadata in `index.html`). | **Selected** |
| Next.js 16 (`output: "export"`) | Already installed. | Carries App Router / Turbopack / `next.config.ts` overhead, `next/font/google` Turbopack resolution fragility on Windows, outputs `out/` instead of standard `dist/`, and still bundles Next runtime code unnecessary for a static SPA. | Rejected |
| Astro | Great static output. | Requires migrating React interactive islands into `.astro` templates; user explicitly requested React + TypeScript + Vite architecture. | Rejected |

### Checked Latest Stable Package Versions
- `react`: `^19.3.1`, `react-dom`: `^19.3.1`
- `vite`: `^8.4.2`, `@vitejs/plugin-react`: `^6.3.1`
- `tailwindcss`: `^4.3.5`, `@tailwindcss/vite`: `^4.3.5`
- `lucide-react`: `^1.81.0`, `clsx`: `^2.1.1`, `tailwind-merge`: `^3.5.0`
- `typescript`: `^5.9.3`
- `vitest`: `^5.1.2`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`
- `@playwright/test`: `^1.65.1`, `@axe-core/playwright`: `^4.11.0`
- `eslint`: `^9.39.0`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`

---

## 2. Styling & Design Token Architecture
- **Tailwind CSS v4 (`@tailwindcss/vite`)** with native CSS custom properties (`src/styles/tokens.css`) scoped via `:root` (Light Mode) and `[data-theme="dark"]` (Dark Mode).
- Self-hosted `.woff2` fonts (`Space Grotesk`, `Plus Jakarta Sans`, `Instrument Serif`) served from `public/fonts/` with `font-display: swap` — zero third-party font network requests, zero privacy leakage, and zero build-time Google Font fetch failures.

---

## 3. Internationalization (ID / EN)
- Structured compile-time TypeScript dictionary (`src/i18n/types.ts`, `src/i18n/en.ts`, `src/i18n/id.ts`) instead of runtime auto-translation or heavy i18next boilerplate.
- TypeScript guarantees 100% key parity between Bahasa Indonesia and English at build time.

---

## 4. `ai-memory` Research (`https://github.com/akitaonrails/ai-memory`)
- **Latest Stable Release:** `v3.7.4` (Rust binary, MIT license).
- **OS Compatibility:** Native Windows installer (`install.ps1` + `install.ps1.sha256`), installs to `%LOCALAPPDATA%\Programs\ai-memory` without administrator privileges. WSL2 is not installed on this machine, making native Windows installation the verified optimal path.
- **Antigravity CLI Support:** First-party support via `ai-memory setup --yes --agent antigravity-cli`.
- **Security Posture:** Local-only SQLite + localhost server (`127.0.0.1`), never bundled into `dist/`, never exposed to the public internet, and never stores credentials.
