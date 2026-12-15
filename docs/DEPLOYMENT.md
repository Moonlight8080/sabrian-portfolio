# Deployment Guide — `sabrian-portfolio`

This portfolio builds into a **100% static `dist/` folder** with zero Node.js server requirement. It can be hosted on cPanel/shared hosting, Netlify, Cloudflare Pages, Vercel, or any static web server.

---

## 1. Local Build & Preview
```powershell
# 1. Install dependencies
pnpm install

# 2. Build production static files into dist/
npm run build

# 3. Preview the exact dist/ build locally at http://127.0.0.1:4173
pnpm preview
```

---

## 2. Deploy to Vercel Hobby (Free — Primary Production Host)
This repository includes a minimal `vercel.json` configured for **Vite** (`pnpm install`, `pnpm build`, output `dist`, SPA deep-link rewrites to `/index.html`, and HTTP security headers) while preserving `public/.htaccess` and `public/_redirects` for other hosts.

```powershell
# Deploy directly to production on Vercel Hobby Free ($0)
vercel deploy --prod --yes
```

Live production URL: `https://sabrian-portfolio.vercel.app`

---

## 3. Deploy to Shared Hosting / cPanel (Apache)
1. Run `npm run build` locally.
2. Open your cPanel **File Manager** and navigate to `public_html/` (or your addon domain folder).
3. Upload **all contents inside `dist/`** (including hidden files like `.htaccess` — enable "Show Hidden Files" in cPanel settings so `.htaccess` is visible).
4. Ensure HTTPS / SSL (AutoSSL or Let's Encrypt) is enabled for your domain.
5. Visit your domain and verify Light/Dark mode, ID/EN language switching, and images load cleanly.

---

## 3. Deploy to Netlify or Cloudflare Pages (Free Static Hosting)
1. Push your repository to GitHub (when ready).
2. Connect the repository in Netlify or Cloudflare Pages:
   - **Build command:** `npm run build`
   - **Publish / Output directory:** `dist`
   - **Node version:** `20` or `22`+
3. `public/_redirects` (`/* /index.html 200`) is automatically copied into `dist/` for SPA routing fallback.

---

## 4. Custom Domain & SEO Checklist
1. Once your domain is live, update `public/sitemap.xml` with your real `https://yourdomain.com/` URL.
2. Optionally set `VITE_SITE_URL` and `VITE_CONTACT_EMAIL` in your hosting provider's Environment Variables (see `docs/ENVIRONMENT.md`) and rebuild.

---

## 5. Troubleshooting
- **Blank page on shared hosting:** Confirm you uploaded the *contents* of `dist/` (so `index.html` sits directly inside `public_html/`), not the `dist` folder itself.
- **404 on refresh:** Confirm `.htaccess` was uploaded into `public_html/` (Apache) or `_redirects` is present (Netlify/Cloudflare).
- **Fonts or images not loading:** Confirm `fonts/` and `assets/` folders inside `dist/` were uploaded completely.
