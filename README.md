# Sabrian Eka Putra (Rian) — Personal Portfolio

An editorial, 3D motion-driven personal portfolio for **Sabrian Eka Putra (Rian)** — *Human Resources Administrator & IT Support | Information Systems Graduate | Data & Operations Enthusiast*.

---

## Architecture & Key Features

- **Interactive 3D Hero Stage ([hero-3d-stage.tsx](src/components/motion/hero-3d-stage.tsx), [hero-3d-canvas.tsx](src/components/motion/hero-3d-canvas.tsx)):** Dynamically imported (`ssr: false`) Three.js WebGL spatial core (`People · Processes · Data · Technology`) with automatic viewport/tab `requestAnimationFrame` pausing, pointer parallax, CSS 3D isometric lattice fallback for compact mobile/reduced-motion/non-WebGL devices, and automatic personal portrait override (`public/assets/profile/profile-main.webp`).
- **Streamlined 7-Chapter UX:** `Hero` -> `About & Verified Highlights (600+, 30%, 82%, 30%)` -> `Skills & Expertise (6 interactive domains)` -> `Professional Experience (7 chapters)` -> `Selected Projects (5 verified initiatives + Case Details modal)` -> `Education, Leadership, Languages & 9 Certifications (Lightbox)` -> `Contact & Grounded Footer`.
- **Self-Hosted Fonts & Local WebP Assets:** `Space Grotesk`, `Instrument Serif`, and `Plus Jakarta Sans` bundled via `next/font/local` (`src/app/fonts/`), paired with local curated Unsplash WebP photography in `public/assets/editorial/` (zero external network font/image dependencies).
- **Security Hardening:** Per-request cryptographic nonce CSP (`src/proxy.ts`), `productionBrowserSourceMaps: false`, hardened headers (`next.config.ts`), `safeExternalUrl()` validation (`src/lib/security.ts`), and path-traversal-safe server `assetManifest` (`src/lib/assets.ts`).

---

## Commands

```bash
cd "C:\Users\Sabrian Eka Putra\sabrian-portfolio"
pnpm install --frozen-lockfile
pnpm dev          # Local development (http://localhost:3000)
pnpm typecheck    # TypeScript strict check
pnpm lint         # ESLint verification
pnpm build        # Production Next.js build
pnpm start        # Serve production build
pnpm test:e2e     # 15 Playwright tests (10 viewports, security headers, 3D, WCAG 2.2 AA)
```

See [`ASSET_GUIDE.md`](./ASSET_GUIDE.md) to replace editorial images with your own portraits, logos, project screenshots, certificate scans, or PDF CV with zero code changes.
