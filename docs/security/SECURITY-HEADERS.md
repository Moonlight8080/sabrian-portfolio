# HTTP Security Headers Specification

- **Configured In:** `next.config.ts` (static security & cache headers) and `src/proxy.ts` (per-request cryptographic nonce CSP).
- **Verified Date:** 2026-11-26

---

## 1. Active Production Headers

| Header | Value | Purpose |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'nonce-<base64>' 'strict-dynamic'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` (+ `upgrade-insecure-requests` on HTTPS production) | Mitigates XSS, script injection, data exfiltration, and clickjacking. Nonce rotates on every request. |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing attacks. |
| `X-Frame-Options` | `DENY` | Legacy clickjacking defense complementing CSP `frame-ancestors 'none'`. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage to external origins while keeping same-origin context. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()` | Disables unused powerful browser APIs and Topics tracking. |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolates browsing context group against cross-origin window leaks. |
| `Cross-Origin-Resource-Policy` | `same-origin` | Restricts unauthorized cross-origin embedding of local assets. |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` *(conditional)* | Enforces HTTPS for 2 years. **Only emitted when `ENABLE_HSTS=true` or production `NEXT_PUBLIC_SITE_URL` begins with `https://`.** |
| `Cache-Control` (assets) | `public, max-age=31536000, immutable` on `/images/*` (and Next.js automatic immutable caching on `/_next/static/*`) | Efficient immutable caching for static assets while HTML pages serve fresh per-request nonces (`private, no-cache, no-store, max-age=0, must-revalidate`). |
| `X-Powered-By` | *Removed* (`poweredByHeader: false`) | Reduces framework version fingerprinting. |

---

## 2. Documented CSP Exceptions & Rationale

1. **`style-src 'self' 'unsafe-inline'`**: Retained because Next.js runtime/layout helpers and Tailwind CSS inline style attributes rely on inline styles. JavaScript execution (`script-src`) does **not** permit `'unsafe-inline'` or `'unsafe-eval'` in production.
2. **Development-Only `'unsafe-eval'`**: Enabled strictly when `NODE_ENV === "development"` for Next.js Fast Refresh/React dev stack traces; completely omitted in `pnpm build` / `pnpm start` production builds.
3. **`img-src 'self' data: blob:`**: Allows self-hosted assets and Next.js inline SVG/data placeholders without opening arbitrary external image hosts.
4. **Fonts (`font-src 'self'`)**: `next/font/google` self-hosts `Newsreader`, `Plus Jakarta Sans`, and `JetBrains Mono` at build time, eliminating external Google Fonts runtime requests.
5. **Conditional HSTS & `upgrade-insecure-requests`**: Both are gated behind explicit HTTPS configuration (`ENABLE_HSTS=true` or HTTPS `NEXT_PUBLIC_SITE_URL`) so local HTTP testing is never broken and HSTS is only sent once valid production TLS is in place.
