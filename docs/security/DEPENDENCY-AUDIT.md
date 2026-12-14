# Dependency & Supply-Chain Security Audit

- **Package Manager:** `pnpm` v12.23.0
- **Lockfile:** `pnpm-lock.yaml` (committed, supply-chain verified)
- **Audit Date:** 2026-11-28

---

## 1. Runtime Dependency Inventory

| Package | Version | Purpose |
|---|---|---|
| `next` | `16.4.6` | App Router framework & production bundler |
| `react` | `19.3.1` | Core UI library |
| `react-dom` | `19.3.1` | DOM renderer |
| `three` | `0.187.0` | Dynamically imported WebGL 3D hero lattice (`ssr: false`) |
| `lucide-react` | `1.81.0` | Tree-shaken SVG icon primitives |
| `class-variance-authority` | `0.7.1` | Typed component variants |
| `clsx` | `2.1.1` | Conditional class builder |
| `tailwind-merge` | `3.7.1` | Tailwind utility class deduplication |

No heavy overlapping motion libraries (`gsap`, `lenis`, `lottie`, `framer-motion`, `@react-three/fiber`) were installed.

---

## 2. Audit Results (`pnpm audit` & `pnpm audit --prod`)

```text
pnpm audit:        No known vulnerabilities found
pnpm audit --prod: No known vulnerabilities found
```
