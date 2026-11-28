# Application Security Review (OWASP ASVS 5.0.0 Reference)

- **Application:** Sabrian Eka Putra — Personal Portfolio (`sabrian-portfolio`)
- **Architecture:** Next.js 16.4.6 (App Router, React 19.3.1, TypeScript strict mode) — read-only informational portfolio with zero backend database, zero authentication, zero public API routes, and zero third-party analytics/marketing scripts.
- **Assessment Date:** 2026-11-26
- **Reference Standard:** OWASP Application Security Verification Standard (ASVS) 5.0.0 (tailored to static/SSR public informational web architecture).

---

## 1. Threat Model & Attack Surface Summary

Because this is a public personal portfolio without user accounts, databases, file uploads, or form-submission endpoints, the primary realistic threat surface consists of:

1. **Client-Side Injection / XSS / Script Hijacking** (e.g., unsafe HTML injection, JSON-LD script breakout, or supply-chain script injection).
2. **Clickjacking & Framing Abuse** (embedding the portfolio inside an untrusted iframe).
3. **Reverse Tabnabbing & Unsafe External Redirects** (`target="_blank"` links or malformed URL protocols).
4. **Dependency / Supply-Chain Vulnerabilities** (vulnerable npm packages or unpinned lockfiles).
5. **Sensitive Information / Privacy Leakage** (exposing private student IDs, `.env.local`, credentials, or server fingerprints).

---

## 2. Verified Security Controls (Mapped to OWASP ASVS 5.0.0)

| Domain | Control Implemented | Verification Evidence | Status |
|---|---|---|---|
| **Architecture & Attack Surface** | Zero database, zero API routes, zero contact-form backend, zero third-party scripts/trackers, `poweredByHeader: false`. | Inspected `src/app/`, `next.config.ts`, and live HTTP response headers (`X-Powered-By` absent). | **Verified** |
| **Input / URL Validation** | All external anchors pass through `safeExternalUrl()` (`src/lib/security.ts`) allowing only `https:` and `mailto:`, rejecting `javascript:`, `data:`, and `http:`. | Code audit of `src/components/ui/external-link.tsx` and Playwright link assertions. | **Verified** |
| **Safe External Links** | Centralized `<ExternalLink>` enforces `target="_blank" rel="noopener noreferrer"` on every external link. | Verified by Playwright across all external anchors on rendered page. | **Verified** |
| **Safe Rendering & JSON-LD Hygiene** | TypeScript `strict: true` + `noUncheckedIndexedAccess: true`. Only one `dangerouslySetInnerHTML` usage exists: static Schema.org JSON-LD in `src/app/page.tsx`, serialized through `serializeJsonLd()` escaping `<`, `>`, `&`, `\u2028`, `\u2029` from compile-time constants. | Code review of `src/lib/security.ts` and `src/app/page.tsx`. | **Verified** |
| **Content Security Policy (CSP)** | Per-request cryptographic nonce generated via Web Crypto (`crypto.getRandomValues`) in `src/proxy.ts`; enforces `script-src 'self' 'nonce-<random>' 'strict-dynamic'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`. Zero `'unsafe-eval'`, zero `'unsafe-inline'` in `script-src`. | Verified via Playwright header assertions and zero runtime CSP console errors. | **Verified** |
| **Clickjacking & MIME Sniffing** | `Content-Security-Policy: frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`. | Verified via live response header tests. | **Verified** |
| **Privacy & Secrets Hygiene** | `.gitignore` blocks `.env*`; `.env.example` contains zero real secrets; personal student ID (NPM) and private data excluded from source and published content. | Verified via repo inspection and `docs/research/VERIFIED-FACTS.md`. | **Verified** |
| **Dependency Supply Chain** | Committed `pnpm-lock.yaml`, pnpm supply-chain policy verification (436/436 entries), minimal dependency tree (7 runtime packages), `pnpm audit` clean. | Verified via `pnpm audit` and `docs/security/DEPENDENCY-AUDIT.md`. | **Verified** |

---

## 3. Honest Remaining Risks & Operational Recommendations

No web deployment is "impossible to hack." The following residual risks require ongoing operational hygiene:

1. **TLS / HTTPS & HSTS Deployment Responsibility:** `Strict-Transport-Security` is intentionally disabled on local HTTP (`ENABLE_HSTS=false`). When deploying to a production HTTPS domain (e.g., Vercel, Cloudflare, or reverse-proxied Node.js), set `NEXT_PUBLIC_SITE_URL=https://<domain>` and `ENABLE_HSTS=true` only after verifying valid HTTPS certificates on the apex domain and subdomains.
2. **Inline Style Allowance (`style-src 'self' 'unsafe-inline'`):** Next.js and Tailwind CSS runtime style attributes require `'unsafe-inline'` in `style-src`. Script execution remains strictly locked to cryptographic nonces (`'strict-dynamic'`), which mitigates XSS execution, though CSS-only injection would remain a concern if untrusted user CSS were ever introduced (currently none exists).
3. **Zero-Day / Future Dependency Advisories:** Dependencies are clean as of 2026-11-26, but Next.js, React, and transitive tooling release security patches regularly. Run `pnpm audit` and update `pnpm-lock.yaml` on a monthly cadence or via Dependabot/Renovate.
4. **External Destination Integrity:** Outbound links point to third-party domains (`linkedin.com`, `id.jobstreet.com`, `youtube.com`, `id.scribd.com`). While protected against tabnabbing (`noopener noreferrer`), external platforms control their own content availability.
5. **Hosting & DNS Controls:** Domain registrar MFA, DNSSEC, TLS 1.2+/1.3 enforcement, and DDoS/rate-limiting protections must be configured at the chosen hosting/CDN provider.
