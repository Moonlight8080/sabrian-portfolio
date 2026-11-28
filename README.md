# Sabrian Eka Putra (Rian) — Personal Portfolio

A custom art-directed, motion-driven personal portfolio for **Sabrian Eka Putra (Rian)** — *Human Resources Administrator & IT Support | Information Systems Graduate | Data & Operations Enthusiast*.

Built strictly inside `sabrian-portfolio/` with Next.js 16 App Router, React 19, TypeScript strict mode, Tailwind CSS 4, a custom lightweight Motion Design System, OWASP-hardened security headers + rotating nonce CSP, WCAG 2.2 AA accessibility, and zero-code-change replaceable media slots.

---

## 1. Architecture Overview

- **Single Source of Truth:** [`src/content/profile.ts`](./src/content/profile.ts) holds all career chapters, metrics, expertise domains, education, leadership, certifications, languages, projects, and expected asset filenames.
- **Zero-404 Asset Manifest:** [`src/lib/assets.ts`](./src/lib/assets.ts) checks `public/assets/` on the server via `node:fs` and feeds `assetManifest` to `<MediaSlot />` components so missing images display bespoke neutral placeholders cleanly without network errors.
- **Native Motion System:** [`src/components/motion/`](./src/components/motion/) implements `MotionProvider`, `ScrollProgress`, `Reveal`, `TextReveal`, `LineDraw`, `ImageReveal`, `CountUp`, and `Lightbox` using `IntersectionObserver`, passive `requestAnimationFrame`, SVG stroke drawing, and CSS custom easing (`prefers-reduced-motion` compliant) with zero external heavy animation libraries.
- **Security Hardening:** [`src/proxy.ts`](./src/proxy.ts) generates a per-request cryptographic nonce CSP (`'strict-dynamic'`), [`next.config.ts`](./next.config.ts) enforces `nosniff`, `DENY`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, and `CORP`, and [`src/lib/security.ts`](./src/lib/security.ts) validates external URLs and sanitizes JSON-LD.

---

## 2. Running Locally & Verifying

```bash
cd "C:\Users\Sabrian Eka Putra\sabrian-portfolio"
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

### Production & QA Commands

```bash
pnpm typecheck    # TypeScript strict check
pnpm lint         # ESLint core-web-vitals + TypeScript rules
pnpm build        # Optimized Next.js production build
pnpm start        # Serve production build locally
pnpm test:e2e     # Playwright E2E, responsive, security & WCAG 2.2 AA axe-core suite
```

---

## 3. Updating Content & Uploading Media

- **Upload portraits, logos, fieldwork photos, certificates, projects, or CV PDF:** Follow [`ASSET_GUIDE.md`](./ASSET_GUIDE.md) — drop files into `public/assets/...` with the documented filenames and refresh.
- **Update career roles, email, LinkedIn, or add project case studies:** Edit [`src/content/profile.ts`](./src/content/profile.ts).
- **Environment variables:** Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` (and `ENABLE_HSTS=true` behind production HTTPS).
