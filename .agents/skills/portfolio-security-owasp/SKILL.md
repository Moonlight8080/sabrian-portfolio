---
name: portfolio-security-owasp
description: >-
  Verify and maintain OWASP ASVS 5.0.0 security controls, HTTP security headers,
  safe external links, CSP hygiene, and dependency audits for the Next.js
  portfolio application.
---

# Portfolio Security & OWASP Verification Skill

Use this skill whenever editing `next.config.*`, `src/proxy.ts` / `middleware`, metadata, external links, dependencies, or deployment settings.

## OWASP ASVS 5.0.0 Verification Baseline

1. **Rendering & Injection Defense**:
   - Keep TypeScript `strict: true` and `noUncheckedIndexedAccess: true`.
   - Never use `dangerouslySetInnerHTML` for untrusted or dynamic user data. For static Schema.org JSON-LD, serialize strictly with `JSON.stringify(data).replace(/</g, "\\u003c")` from strongly typed constant objects.
   - Validate all external URLs through a centralized `safeExternalUrl()` utility permitting only `https:` (and `mailto:` when explicitly configured).
   - Every external anchor uses `target="_blank" rel="noopener noreferrer"`.
2. **HTTP Security Headers** (`next.config.ts`):
   - `Content-Security-Policy` (restrictive `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, documented Next.js script/style directives).
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains` (production HTTPS deployment only; documented in `docs/security/SECURITY-HEADERS.md`).
   - `X-Frame-Options: DENY` (legacy fallback paired with `frame-ancestors 'none'`).
   - Disable `poweredByHeader: false` in `next.config.ts`.
3. **Minimal Attack Surface**:
   - No unnecessary API routes, databases, contact form endpoints, or third-party tracking scripts.
   - Never commit `.env.local` or secrets; keep `.env.example` clean and secret-free.
4. **Dependency Hygiene**:
   - Commit `pnpm-lock.yaml`.
   - Run `pnpm audit` and verify zero unresolved high/critical vulnerabilities in production dependencies.
   - Update `docs/security/DEPENDENCY-AUDIT.md` and `docs/security/SECURITY-REVIEW.md` after every major change.
