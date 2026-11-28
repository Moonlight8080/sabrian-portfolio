# Asset Upload & Replacement Guide (`sabrian-portfolio`)

This portfolio uses a **zero-code-change asset detection architecture** (`src/lib/assets.ts`). Every media slot checks `public/assets/` on the server at request time:
- When a file with the documented filename is **absent**, the site renders a refined neutral architectural placeholder without triggering any `404` network requests.
- When you **drop the real file** into `public/assets/` using the exact filename below, it activates automatically on page load—no source-code edit required.

---

## 1. Directory Tree

```text
public/assets/
├── profile/        # Hero & About personal portraits
├── logos/          # Genuine organization & university logos
├── experience/     # Role photographs, fieldwork, e-filing & survey visuals
├── education/      # Campus photograph
├── certificates/   # Scans/exports of all 9 certifications
├── projects/       # Project main images & gallery screenshots
├── gallery/        # Organizational & KKN 2022 leadership photos
└── cv/             # Optional downloadable PDF resume
```

---

## 2. Profile Portraits (`public/assets/profile/`)

| Filename | Where It Appears | Recommended Dimensions | Format |
|---|---|---|---|
| `profile-main.webp` | Hero Introduction (`HeroSection`) | `1000 × 1250 px` (4:5 portrait) | `.webp` (or `.avif`) |
| `profile-secondary.webp` | About Me (`AboutSection`) | `900 × 1125 px` (4:5 portrait) | `.webp` (or `.avif`) |

---

## 3. Organization & University Logos (`public/assets/logos/`)

Prefer clean vector `.svg` files with transparent backgrounds (or crisp square/landscape `.png`/`.webp` if `.svg` is unavailable—if using `.png`, update the extension in `src/content/profile.ts`).

| Filename | Organization / Institution | Recommended Size | Format |
|---|---|---|---|
| `pramita-logo.svg` | pramitalab.id | `240 × 80 px` (or square) | `.svg` |
| `bps-logo.svg` | Badan Pusat Statistik (SE2026 & Internship) | `240 × 80 px` (or square) | `.svg` |
| `tomoro-logo.svg` | TOMORO COFFEE | `240 × 80 px` (or square) | `.svg` |
| `berkah-jaya-logo.svg` | Berkah Jaya Furniture | `240 × 80 px` (or square) | `.svg` |
| `al-azhar-logo.svg` | Al Azhar Islamic School Indonesia | `240 × 80 px` (or square) | `.svg` |
| `trans-studio-logo.svg` | Trans Studio | `240 × 80 px` (or square) | `.svg` |
| `uin-raden-intan-logo.svg` | UIN Raden Intan Lampung | `240 × 240 px` (1:1 emblem) | `.svg` |

---

## 4. Experience & Education Visuals (`public/assets/experience/` & `public/assets/education/`)

All landscape slots use a `3:2` aspect ratio (`1200 × 800 px` recommended, `.webp`).

| Path | Section / Role | Purpose |
|---|---|---|
| `public/assets/experience/pramita-office.webp` | Experience 01 (`pramitalab.id`) | HR Administration & workplace environment |
| `public/assets/experience/bps-fieldwork.webp` | Experience 02 (`BPS SE2026`) | SE2026 field data collection photo |
| `public/assets/experience/bps-se2026-competition.webp` | Experience 02 (`BPS SE2026`) | SE2026 competition / outreach documentation |
| `public/assets/experience/bps-internship.webp` | Experience 03 (`BPS Internship`) | Internship activity photograph |
| `public/assets/experience/bps-efiling-preview.webp` | Experience 03 (`BPS Internship`) | e-Filing platform interface screenshot |
| `public/assets/experience/tomoro-survey.webp` | Experience 04 (`TOMORO COFFEE`) | Business location survey photograph |
| `public/assets/experience/tomoro-map.webp` | Experience 04 (`TOMORO COFFEE`) | Site map / location assessment document |
| `public/assets/experience/berkah-jaya-work.webp` | Experience 05 (`Berkah Jaya Furniture`) | Administrative data & reporting work |
| `public/assets/experience/al-azhar-it-support.webp` | Experience 06 (`Al Azhar`) | IT Support & academic system photo |
| `public/assets/experience/trans-studio-work.webp` | Experience 07 (`Trans Studio`) | Frontliner & POS operations visual |
| `public/assets/education/university-campus.webp` | Education (`UIN Raden Intan Lampung`) | Campus photograph |

---

## 5. Leadership & Community Gallery (`public/assets/gallery/`)

| Path | Description | Recommended Size | Format |
|---|---|---|---|
| `public/assets/gallery/leadership-hima-events.webp` | Student Association of Information Systems — Events Division | `1200 × 800 px` (3:2) | `.webp` |
| `public/assets/gallery/leadership-kkn-2022.webp` | Community Service Program Coordinator — KKN 2022 | `1200 × 800 px` (3:2) | `.webp` |
| `public/assets/gallery/leadership-community.webp` | Community collaboration & organizational documentation | `1200 × 800 px` (3:2) | `.webp` |

---

## 6. Certifications (`public/assets/certificates/`)

Recommended dimensions: `1400 × 1000 px` landscape `.webp` (clean scan or digital export without private IDs you wish to redact).

| # | Filename | Certificate |
|---|---|---|
| 01 | `cert-01-gnik-2026.webp` | Digital Disruption & Transformation, Social Influence, Emotional Intelligence... — Gerakan Nasional Indonesia Kompeten (2026) |
| 02 | `cert-02-toafl-ept-510-2026.webp` | TOAFL EPT-510 — UIN Raden Intan Lampung Language Development Center (2026) |
| 03 | `cert-03-bps-se2026-mooc-2026.webp` | MOOC Pelatihan Petugas SE2026 — Badan Pusat Statistik (2026) |
| 04 | `cert-04-myskill-frontend-2023.webp` | Introduction to Frontend — MySkill (2023) |
| 05 | `cert-05-dicoding-ai-2026.webp` | Belajar Dasar AI — Dicoding (2026) |
| 06 | `cert-06-dicoding-data-science-2026.webp` | Belajar Dasar Data Science — Dicoding (2026) |
| 07 | `cert-07-dicoding-fabric-2026.webp` | Belajar Penerapan Data Science dengan Microsoft Fabric — Dicoding (2026) |
| 08 | `cert-08-dicoding-python-2026.webp` | Memulai Pemrograman dengan Python — Dicoding (2026) |
| 09 | `cert-09-dicoding-sql-2026.webp` | Belajar Dasar Structured Query Language (SQL) — Dicoding (2026) |

---

## 7. Optional Downloadable CV (`public/assets/cv/`)

| Filename | Behavior | Format |
|---|---|---|
| `sabrian-eka-putra-cv.pdf` | Automatically enables the **"Download Sabrian Eka Putra CV"** button in the Contact section once placed in `public/assets/cv/`. | `.pdf` |

---

## 8. How to Add Additional Certificates or Projects

### Adding Another Certificate
1. Drop the certificate image into `public/assets/certificates/cert-10-slug.webp`.
2. Append a `CertificateItem` entry to `portfolioData.certificates` in `src/content/profile.ts`.

### Adding Projects & Project Galleries
1. Save project screenshots inside `public/assets/projects/<project-slug>-main.webp` (recommended `1600 × 1000 px`) and optional secondary gallery images (`<project-slug>-01.webp`, etc.).
2. Add a `ProjectItem` object to `portfolioData.projects` in `src/content/profile.ts` with `title`, `category`, `year`, `shortDescription`, `problemOrObjective`, `contribution`, `tools`, `mainImage`, optional `gallery`, optional `externalUrl`, and optional `verifiedOutcome`.
3. The Selected Work gallery, category filters, detail modal, and image Lightbox activate automatically as soon as `projects` contains one or more entries.
