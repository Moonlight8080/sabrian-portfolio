# Asset Audit — `sabrian-portfolio` (`public/assets/`)

**Audit Date:** 2026-12-15  
**Source of Truth:** Current filesystem in `public/assets/` (18 active image files; 4 legacy placeholder files deleted by user).  
**Method:** Direct visual inspection & OCR reading of every image file plus binary header dimension/size measurement.

---

## 1. Profile & Editorial Assets (`public/assets/profile/` & `public/assets/editorial/`)

| Filename | Actual Visual Subject | Dimensions (Format / Size) | Intended Section | Previous Mapping | Recommended Mapping & Render Rules | Confidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `public/assets/profile/1000001407.png` | Real formal studio portrait of Sabrian Eka Putra in dark navy suit jacket, white shirt, slate-blue tie, wristwatch, clasped hands on smooth cool-grey studio backdrop (top `0%–21%` empty headroom; eyes at `~33%` Y) | `2032×2712` (`3:4`, PNG, `2,738.8 KB`) | Hero (`#home`) | Unmapped (old `profile-active.webp` deleted) | `profileConfig.portrait` (`isPlaceholder: false`) + WebP companion `1000001407-opt.webp` (`1080×1442`) via `<picture>`; `aspect-[4/5] object-cover object-[50%_24%]` (zero head/hand crop) | **High** |
| `public/assets/editorial/LPNK Digital e-Filing PPID Portal Support.png` | Real screenshot of public BPS Provinsi Lampung portal (`lampung.bps.go.id`) showing navbar, hero banner, search bar, and 5 provincial statistical cards | `1896×898` (`2.11:1`, PNG, `363.9 KB`) | Projects (`bps-efiling-ppid`) & Experience (`bps-internship`) | Old `architecture-systems.webp` deleted | `projects.items[bps-efiling-ppid]` + WebP companion; `object-cover object-top` in `aspect-[16/9]` (cleanly trims corner floating widgets) | **High** |
| `public/assets/editorial/Economic Census 2026 SE2026 Field Data Digitization.png` | Real screenshot of official `Fasih - Badan Pusat Statistik` web landing page & 3-phone FASIH mobile showcase (public demo data only) | `1890×892` (`2.12:1`, PNG, `632.2 KB`) | Projects (`bps-se2026-field`) & Experience (`bps-se2026`) | Old `data-analytics.webp` deleted | `projects.items[bps-se2026-field]` + WebP companion; `object-contain bg-[#f8fafc] p-1.5` in `aspect-[16/9]` so left `Fasih` logo & right phones never clip | **High** |
| `public/assets/editorial/Archive Standardization Visual Reporting Workflow.webp` | Editorial indoor workspace photo of a laptop displaying a dark analytics reporting dashboard beside a potted plant | `1200×800` (`1.50:1`, WEBP, `91.1 KB`) | Projects (`bjf-archive-reporting`) & Experience (`bjf-admin`) | Previously shared `workspace-minimal.webp` | `projects.items[bjf-archive-reporting]`; `object-cover object-center` in `aspect-[16/9]` | **High** |
| `public/assets/editorial/logo uin.jpg` | Official square institutional crest & wordmark of Universitas Islam Negeri Raden Intan Lampung on solid `#ffffff` background | `554×554` (`1.00:1`, JPEG, `28.0 KB`) | Education (`#education`) | Old `campus-architecture.webp` deleted | Dedicated white institutional emblem card (`bg-white p-6 object-contain`) — NEVER `object-cover` banner | **High** |
| `public/assets/editorial/operations-office.webp` | Bright modern high-rise office interior overlooking city skyline | `1200×800` (`1.50:1`, WEBP, `148.0 KB`) | Projects (`tomoro-location-db`) & Experience (`tomoro-bd`, `trans-studio`) | `editorialImages.operationsOffice` | Preserve as `operationsOffice` (`object-cover`) | **High** |
| `public/assets/editorial/tech-infrastructure.webp` | Macro close-up of dark blue/teal motherboard PCB & controller chip | `1200×800` (`1.50:1`, WEBP, `185.8 KB`) | Projects (`al-azhar-academic-admin`) & Experience (`al-azhar-it`) | `editorialImages.techInfrastructure` | Preserve as `techInfrastructure` (`object-cover`) | **High** |
| `public/assets/editorial/workspace-minimal.webp` | Symmetrical modern office hallway and lounge workspace | `1200×801` (`1.50:1`, WEBP, `80.3 KB`) | Experience (`pramita-hr`) | `editorialImages.workspace` | Preserve as `workspace` (`object-cover`) | **High** |

---

## 2. Certificate Scans (`public/assets/certificates/` — 10 Real Uploaded Files)

All 10 files are visually verified certificates awarded to **Sabrian Eka Putra**. All thumbnails use `object-contain` inside a matted `aspect-[1.42/1]` frame so zero text, borders, or seals are cropped.

| # | Filename | Verified Title (OCR) | Issuing Organization (OCR) | Verified Date (OCR) | Credential ID / Verification URL (OCR) | Dimensions & Size | Confidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `sertifikat_maganghub - Sabrian Eka Putra-1.jpg` | Program Pemagangan Lulusan Perguruan Tinggi — Analis Tata Usaha & Layanan Internal (BPS Provinsi Lampung, Predikat BAIK) | Kementerian Ketenagakerjaan RI & BPS Provinsi Lampung | `26 Mei 2026` *(period: 24 Nov 2025 – 23 Mei 2026)* | `MN.018.020533.02.2025` | `1683×1190` JPEG (`125.4 KB`) | **High** |
| 2 | `Essential Skills - Adaptability-1.jpg` | Pembekalan 12+ Essential Skills Program Magang Nasional: Adaptability | Gerakan Nasional Indonesia Kompeten (GNIK) & Kemnaker RI | `12 Februari 2026` | QR only (no text ID) | `1683×1191` JPEG (`159.1 KB`) | **High** |
| 3 | `Essential Skills - Design Thinking-1.jpg` | Pembekalan 12+ Essential Skills Program Magang Nasional: Design Thinking | Gerakan Nasional Indonesia Kompeten (GNIK) & Kemnaker RI | `07 Februari 2026` | QR only (no text ID) | `1683×1191` JPEG (`159.4 KB`) | **High** |
| 4 | `sertifikat_course_902_Belajar Penerapan Data Science dengan Microsoft Fabric-1.jpg` | Belajar Penerapan Data Science dengan Microsoft Fabric | Dicoding Indonesia | `03 Januari 2026` *(valid until 03 Jan 2029)* | `KEXL2D5Q0ZG2` · `https://www.dicoding.com/certificates/KEXL2D5Q0ZG2` | `1683×1190` JPEG (`139.7 KB`) | **High** |
| 5 | `sertifikat_course_Memulai Pemrograman dengan Python-1.jpg` | Memulai Pemrograman dengan Python | Dicoding Indonesia | `03 Januari 2026` *(valid until 03 Jan 2029)* | `MRZM632WRPYQ` · `https://www.dicoding.com/certificates/MRZM632WRPYQ` | `1683×1190` JPEG (`137.2 KB`) | **High** |
| 6 | `sertifikat_course_Belajar Dasar Data Science-1.jpg` | Belajar Dasar Data Science | Dicoding Indonesia | `31 Oktober 2025` *(valid until 31 Oct 2028)* | `JMZVVO1J3ZN9` · `https://www.dicoding.com/certificates/JMZVVO1J3ZN9` | `1683×1190` JPEG (`135.1 KB`) | **High** |
| 7 | `sertifikat_course_Introduction to Financial Literacy-1.jpg` | Introduction to Financial Literacy | Dicoding Indonesia | `31 Oktober 2025` *(valid until 31 Oct 2028)* | `1OP8JR0QLPQK` · `https://www.dicoding.com/certificates/1OP8JR0QLPQK` | `1683×1190` JPEG (`136.1 KB`) | **High** |
| 8 | `sertifikat_course_Belajar Dasar AI-1.jpg` | Belajar Dasar AI | Dicoding Indonesia | `27 Oktober 2025` *(valid until 27 Oct 2028)* | `NVP7JNKOOXR0` · `https://www.dicoding.com/certificates/NVP7JNKOOXR0` | `1683×1190` JPEG (`134.1 KB`) | **High** |
| 9 | `Sertifikat Toafl - Sabrian Eka Putra-1.jpg` | **English Proficiency Test (EPT — Equivalent TOEFL Score: 510)** *(filename says "Toafl", actual scan is English Proficiency Test)* | Language Development Center, UIN Raden Intan Lampung | `2/3/2025` *(valid 2 years)* | `B.353 /Un.16/PP.00.9/PPB/2 /2025` | `1440×1012` JPEG (`229.0 KB`) | **High** |
| 10 | `Sabrian Eka Putra  - E-Certif SC Introduction to Frontend-1.jpg` *(two spaces before `-`)* | Short Class Software Engineering: Introduction to Frontend | MySkill (`PT Linimuda Inspirasi Negeri`) | `March 18, 2023` | `26585/WEB/LM/03/2023` | `1440×810` JPEG (`70.9 KB`, 16:9) | **High** |

### Additional Documented Credentials Without Uploaded Image Scans (2)
1. **MOOC Pelatihan Petugas SE2026** — Badan Pusat Statistik (`2026`) — preserved as a clearly labeled text record (`Document scan not attached`; no fake certificate graphic).
2. **Belajar Dasar Structured Query Language (SQL)** — Dicoding (`2026`) — preserved as a clearly labeled text record (`Document scan not attached`; no fake certificate graphic).

---

## 3. Data Integrity & Privacy Notices
1. **Filename vs. Visual Content Correction (`#9`):** `Sertifikat Toafl - Sabrian Eka Putra-1.jpg` is visually an **English Proficiency Test (EPT / Equivalent TOEFL Score: 510)** dated `2/3/2025`. Portfolio metadata has been corrected to match the real certificate.
2. **Printed PII Advisory (`#1` and `#9`):** Both user-uploaded official scans print Place & Date of Birth (`Denpasar, 12 September 2002`), and `#9` prints Student Number (`2071020027`). No NIK, personal phone number, or home address appears on any file. Original user files were preserved untouched; Sabrian may optionally blur those lines locally and re-upload if desired.
3. **Web Performance Optimization:** Three non-destructive WebP companions (`1000001407-opt.webp`, `Economic Census 2026 SE2026 Field Data Digitization-opt.webp`, `LPNK Digital e-Filing PPID Portal Support-opt.webp`) are generated alongside the original PNGs and served via `<picture>` to cut Hero/Project payload by >90% while preserving untouched PNG masters.
