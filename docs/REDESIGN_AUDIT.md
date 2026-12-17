# Redesign Audit — `sabrian-portfolio`

**Audit Date:** 2026-12-17  
**Starting Commit:** `d0d193a` (built on baseline `ae9718a472d54ee85b75dafa5df61a32031669cc`)  
**Stack Preserved:** React 19 + TypeScript Strict + Vite 8 + Tailwind CSS v4 + Vitest + Playwright + `@axe-core/playwright`

---

## 1. Pre-Redesign Findings
1. **Visual Identity:** Previous warm paper (`#F7F6F2`) / neutral dark (`#0B0F17`) lacked a strong signature Blue brand identity and still felt like a conventional vertical CV rather than a designer-crafted personal technology portfolio inspired by `latasyaportfolio.vercel.app`.
2. **Logo & Wordmark:** Used a generic blue square `SE` box beside plain text instead of a distinctive architectural monogram + custom wordmark (`SABRIAN EKA PUTRA.`).
3. **Missing Visual Technology Marquee & AI Tools Group:** No contained stadium technology strip and no dedicated `AI TOOLS & WORKFLOWS` group (`Claude`, `Google Gemini`, `Antigravity`, `Muse AI`).
4. **Unconnected Documents:** 4 newly added user files sat loose at `public/assets/` (`1767679541294.jpg`, `1776154223312.jpg`, `EN New CV 2026 Sabrian Eka Putra.pdf`, `Sertifikat-Sertifikat Kelulusan.pdf`), `Belajar Dasar SQL` certificate existed on Page 18 of a local Downloads dossier, and the newest complete CV (`ID New CV 2026 Sabrian Eka Putra.pdf`) sat in `Downloads/`.
5. **No Dedicated Awards & Recognition Section:** Two verified 2026 provincial competition awards (BPS Lampung 1st Place & Dinas BMBK Lampung Favorite Winner) had no dedicated showcase.
6. **Contact Friction:** Used a multi-field `"Compose an Inquiry Brief"` form with a static-site disclaimer instead of a direct, clean email CTA (`sabrian1209@gmail.com`).
7. **Privacy Risk Caught:** `Sertifikat-Sertifikat Kelulusan.pdf` printed Sabrian's 16-digit NIK on Page 1; mitigated by rendering a clean redacted JPEG for public display and moving the raw PDF out of `public/assets/` into gitignored `.local-originals/`.
