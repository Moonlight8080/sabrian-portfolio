# Application Security Review (OWASP ASVS 5.0.0 Reference)

- **Application:** Sabrian Eka Putra — Personal Portfolio (`sabrian-portfolio`)
- **Architecture:** Next.js 16.4.6 (App Router, React 19.3.1, TypeScript strict mode) with interactive Three.js WebGL hero canvas, local self-hosted fonts (`next/font/local`), local editorial WebP imagery, zero database, zero authentication, zero file-upload endpoint, and zero third-party analytics/trackers.
- **Assessment Date:** 2026-11-28

---

## 1. Static & Runtime Security Audit Checks Performed

| Check Category | Tool / Method | Findings | Status |
|---|---|---|---|
| **Dependency Vulnerabilities** | `pnpm audit` & `pnpm audit --prod` (including `three@0.187.0`) | `No known vulnerabilities found` across full and production dependency trees | **Verified Clean** |
| **Exposed Secrets / Credentials / Env Vars** | Static scan of `src/`, `public/`, `.env.example`, `.gitignore` | Zero hardcoded API keys, tokens, passwords, or `.env.local` files in repo; only public `NEXT_PUBLIC_SITE_URL` and `ENABLE_HSTS` in `.env.example` | **Verified Clean** |
| **Source Map Exposure** | `next.config.ts` (`productionBrowserSourceMaps: false`) | Client browser source maps disabled in production builds | **Verified Clean** |
| **XSS & Unsafe HTML Rendering** | Code audit of `src/` (`dangerouslySetInnerHTML`, `innerHTML`, `eval`) | Only 1 `dangerouslySetInnerHTML`: static Schema.org JSON-LD serialized through `serializeJsonLd()` (`<`, `>`, `&`, `\u2028`, `\u2029` escaped) | **Verified Clean** |
| **External Link & URL Validation** | `safeExternalUrl()` (`https:` / `mailto:` allowlist) + Playwright assertions | All external links enforce `https://` + `target="_blank" rel="noopener noreferrer"` | **Verified Clean** |
| **Content Security Policy (CSP)** | `src/proxy.ts` + Playwright HTTP header verification | Rotating cryptographic per-request `nonce`, `script-src 'self' 'nonce-...' 'strict-dynamic'`, `object-src 'none'`, `frame-ancestors 'none'`, `img-src 'self' data: blob:`, zero `'unsafe-eval'`, zero `'unsafe-inline'` in `script-src` | **Verified Clean** |
| **HTTP Security Headers** | `next.config.ts` + Playwright live header tests | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `COOP: same-origin`, `CORP: same-origin`, `poweredByHeader: false` | **Verified Clean** |
| **File Path Traversal Defense** | `src/lib/assets.ts` (`assetExists()`) | Normalizes and asserts paths resolve strictly under `public/` before `fs.existsSync` | **Verified Clean** |

---

## 2. Residual Risks & Operational Guidance

No public web application can be claimed "100% unhackable." Remaining operational responsibilities when deploying:

1. **HTTPS & HSTS Activation:** `Strict-Transport-Security` and `upgrade-insecure-requests` activate when `ENABLE_HSTS=true` or `NEXT_PUBLIC_SITE_URL` uses `https://`. Enable only once production TLS certificates are active.
2. **Inline Style Directive (`style-src 'self' 'unsafe-inline'`):** Retained for Next.js / Tailwind CSS inline style attributes while keeping `script-src` locked to rotating nonces.
3. **Ongoing Dependency Patching:** Re-run `pnpm audit` regularly and apply security updates to `next`, `react`, and `three`.
4. **Hosting / DNS Security:** Configure MFA, DNSSEC, and TLS 1.2+/1.3 at your hosting provider (e.g., Vercel or reverse-proxied Node.js).
