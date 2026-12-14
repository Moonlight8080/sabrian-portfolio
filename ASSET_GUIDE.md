# Asset Upload & Editorial Attribution Guide (`sabrian-portfolio`)

This portfolio combines **zero-code-change personal asset overrides** (`src/lib/assets.ts`) with **verified free-license local Unsplash WebP imagery** (`public/assets/editorial/`) so there are never broken URLs, 404 requests, or misleading stock portraits.

---

## 1. Curated Local Editorial Assets (`public/assets/editorial/`)

Downloaded locally in WebP format (`w=1200`, `q=80`) under the [Unsplash License](https://unsplash.com/license):

| Local File | Where Used (Fallback) | Source Attribution |
|---|---|---|
| `workspace-minimal.webp` | About Workspace & Berkah Jaya Project | `https://images.unsplash.com/photo-1497366216548-37526070297c` |
| `data-analytics.webp` | BPS SE2026 Field Data Operations Project | `https://images.unsplash.com/photo-1551288049-bebda4e38f71` |
| `architecture-systems.webp` | BPS LPNK e-Filing & PPID Project | `https://images.unsplash.com/photo-1486406146926-c627a92ad1ab` |
| `tech-infrastructure.webp` | Al Azhar Academic Digital System Project | `https://images.unsplash.com/photo-1518770660439-4636190af475` |
| `operations-office.webp` | TOMORO COFFEE Location Intelligence Project | `https://images.unsplash.com/photo-1497215728101-856f4ea42174` |
| `campus-architecture.webp` | UIN Raden Intan Lampung Education Visual | `https://images.unsplash.com/photo-1507842217343-583bb7270b66` |

---

## 2. Personal Override Paths (Drop Files Here — Zero Code Changes)

When you drop your own verified photo, logo, project screenshot, certificate scan, or PDF resume into the path below, the server detects it automatically via `fs.existsSync` and displays it in place of the editorial fallback or 3D stage.

### Portraits (`public/assets/profile/`)
- `profile-main.webp` (`1000 × 1250 px`, 4:5) — Overrides the Hero 3D Spatial Core with your portrait
- `profile-secondary.webp` (`1200 × 800 px`) — Overrides the About workspace photo

### Organization & University Logos (`public/assets/logos/`)
- `pramita-logo.svg`
- `bps-logo.svg`
- `tomoro-logo.svg`
- `berkah-jaya-logo.svg`
- `al-azhar-logo.svg`
- `trans-studio-logo.svg`
- `uin-raden-intan-logo.svg`

### Project Screenshots (`public/assets/projects/`)
- `bps-efiling-case.webp`
- `bps-se2026-case.webp`
- `berkah-jaya-case.webp`
- `al-azhar-case.webp`
- `tomoro-case.webp`

### Experience Visuals (`public/assets/experience/`) & Campus (`public/assets/education/`)
- `pramita-office.webp`, `bps-fieldwork.webp`, `bps-se2026-competition.webp`, `bps-internship.webp`, `bps-efiling-preview.webp`, `tomoro-survey.webp`, `tomoro-map.webp`, `berkah-jaya-work.webp`, `al-azhar-it-support.webp`, `trans-studio-work.webp`
- `public/assets/education/university-campus.webp`

### Certifications (`public/assets/certificates/`)
- `cert-01-gnik-2026.webp` through `cert-09-dicoding-sql-2026.webp`

### Optional Downloadable CV (`public/assets/cv/`)
- `sabrian-eka-putra-cv.pdf` — Automatically enables the CV download button in the Contact section.
