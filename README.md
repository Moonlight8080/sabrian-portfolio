# Sabrian Eka Putra (Rian) — Personal Portfolio

A fast, accessible, bilingual (**English** & **Bahasa Indonesia**), dual-theme (**Light Mode** & **Dark Mode**) personal portfolio built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**.

Designed around an **Editorial + Modern Personal Technology Portfolio** direction showcasing Sabrian's verified multidisciplinary background across **HR Administration**, **HRIS/HRMS workflows**, **IT Support**, **Information Systems**, and **Data & Operational Process Improvement**.

---

## Technology Stack

- **UI Framework:** React 19 + TypeScript (strict mode)
- **Build Tool:** Vite 8 (pure static `dist/` output — zero Node.js server required)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + semantic Light/Dark CSS tokens (`src/styles/tokens.css`)
- **Typography:** Self-hosted `.woff2` (`Space Grotesk`, `Instrument Serif`, `Plus Jakarta Sans`)
- **Icons:** `lucide-react`
- **Testing & QA:** Vitest + React Testing Library, Playwright + `@axe-core/playwright` (WCAG 2.2 AA), ESLint 9

---

## Folder Structure

```text
sabrian-portfolio/
├── index.html                  # Zero-FOUC theme/lang init, SEO, Open Graph, Schema.org JSON-LD
├── public/
│   ├── fonts/                  # Self-hosted .woff2 fonts
│   ├── assets/
│   │   ├── profile/            # Replaceable portrait (profile-active.webp)
│   │   └── editorial/          # Local verified editorial photography (.webp)
│   ├── .htaccess               # Apache/cPanel SPA fallback + security headers
│   ├── _redirects              # Netlify/Cloudflare Pages SPA fallback
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/             # Layout (Header, Footer) & UI primitives (Modal, ThemeToggle, LanguageSwitch)
│   ├── context/                # ThemeContext & LanguageContext
│   ├── data/                   # profileConfig.ts (central portrait & contact config)
│   ├── hooks/                  # useActiveSection, useReducedMotion
│   ├── i18n/                   # Complete typed EN & ID translation dictionaries
│   ├── lib/                    # Security & utility helpers
│   ├── sections/               # Hero, About, Experience, Projects, Skills, Education, Contact
│   ├── styles/                 # fonts.css, tokens.css, index.css
│   └── __tests__/              # Vitest unit & component tests
├── tests/                      # Playwright E2E, responsive & WCAG 2.2 AA suite
└── docs/                       # Audit, PRD, Design System, AI Memory, Security, Test & Deployment docs
```

---

## Getting Started

```powershell
# Install dependencies
pnpm install

# Start local development server
pnpm dev
```

## Build & Preview

```powershell
# Typecheck + build static production output into dist/
npm run build

# Preview exact dist/ output locally at http://127.0.0.1:4173
pnpm preview
```

## Testing & Quality Checks

```powershell
pnpm typecheck     # TypeScript strict validation
pnpm lint          # ESLint 9 check
pnpm test:unit     # Vitest unit & component tests
pnpm test:e2e      # Playwright E2E, responsive & WCAG 2.2 AA (runs against dist/)
pnpm qa:all        # Run all checks in sequence
```

---

## Maintenance Guides

### 1. How to Replace the Temporary Portrait Photo
1. Prepare your real photograph (recommended: `800×1000` portrait `4:5` aspect ratio, `.webp` or `.jpg`).
2. Save it to `public/assets/profile/profile-active.webp` (overwriting the temporary Unsplash placeholder).
3. Open `src/data/profileConfig.ts` and change `isPlaceholder: true` to `isPlaceholder: false`.
4. Rebuild (`npm run build`). No React components need to be edited.

### 2. How to Add or Edit Projects
- Edit the `projects.items` array in **both** `src/i18n/en.ts` and `src/i18n/id.ts`.
- TypeScript enforces identical schema and category types across both languages.

### 3. How to Update Translations (ID / EN)
- English copy lives in `src/i18n/en.ts`.
- Bahasa Indonesia copy lives in `src/i18n/id.ts`.
- Both files implement `PortfolioDictionary` (`src/i18n/types.ts`) so missing keys are caught at compile time.

### 4. How to Customize Design Tokens (Light & Dark Themes)
- Edit CSS custom properties in `src/styles/tokens.css`:
  - `:root` controls **Light Mode**.
  - `[data-theme="dark"]` controls **Dark Mode**.
- Re-run `pnpm test:e2e` after color changes to confirm WCAG 2.2 AA contrast remains at 0 violations.

---

## Deployment
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for step-by-step instructions covering cPanel/shared hosting, Netlify, Cloudflare Pages, and custom domain configuration.
