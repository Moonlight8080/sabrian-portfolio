# Document Recovery Report — `sabrian-portfolio`

**Recovery Date:** 2026-12-17  
**Locations Searched:** `sabrian-portfolio/public/assets/`, `Desktop`, `Documents`, `Downloads` (including `Downloads/ABDM/Documents`), `Pictures`, and `OneDrive` (excluding system, cache, `AppData`, `node_modules`, and `.git` directories).  
**Rule Followed:** No original source files outside the repository were modified or deleted; verified assets were copied/extracted cleanly into `public/assets/`.

---

## 1. Recovered & Integrated Documents

| Document | Original Source Path | Verified Identity | PII Screening | Public Portfolio Asset Path |
| :--- | :--- | :--- | :--- | :--- |
| **Latest Public CV** | `Downloads\ID New CV 2026 Sabrian Eka Putra.pdf` (`2026-10-08`, 2 pages, `108.7 KB`) | Complete 2026 CV (includes all 9 core certifications incl. BPS MOOC SE2026, 3 HMJ Secretariat bullets, both 2026 awards; cleaner & newer than `EN New CV 2026` dated `2026-09-23`) | Zero NIK, zero KK, zero street address, zero DOB, zero signature; lists approved email `sabrian1209@gmail.com` | `public/assets/documents/cv-sabrian-eka-putra.pdf` |
| **BPS MOOC SE2026 Certificate** | `public/assets/Sertifikat-Sertifikat Kelulusan.pdf` (Page 1, identical to `Downloads\Sertifikat-Sertifikat Kelulusan.pdf`) | `MOOC Pelatihan Petugas SE2026`, Pusdiklat BPS, `01 Juni 2026`, No. `41237/BANGKOM/18380/BPS/A/2026` | **Raw PDF contained 16-digit NIK** -> rendered to JPEG with NIK masked (`[REDACTED]`); raw PDF moved to gitignored `.local-originals/` | `public/assets/certificates/sertifikat_bps_mooc_se2026.jpg` |
| **Dicoding SQL Certificate** | `Downloads\ABDM\Documents\ID Lengkap New CV 2026 Sabrian Eka Putra_compressed-compressed.pdf` (**Page 18 only**) | `Belajar Dasar Structured Query Language (SQL)`, Dicoding Indonesia, `04 November 2025` (valid to `04 Nov 2028`), ID `2VX350M6JPYQ`, `dicoding.com/certificates/2VX350M6JPYQ` | Page 18 has zero sensitive PII (entire 26-page dossier strictly excluded because pages 1–5 contain SKCK/KTP/signature) | `public/assets/certificates/sertifikat_course_Belajar Dasar SQL-1.jpg` |
| **Award 1 (BPS Lampung)** | `public/assets/1767679541294.jpg` | **Juara 1** Lomba Video Challenge Sosialisasi Sensus Ekonomi 2026, BPS Provinsi Lampung, `06 Januari 2026`, No. `B-1/18000/KP.390/2026` | Clean public award certificate | `public/assets/awards/bps-se2026-video-juara-1.jpg` |
| **Award 2 (Dinas BMBK Lampung)** | `public/assets/1776154223312.jpg` | **Juara Favorit** Lomba Video Kreatif *"Rekam Jejak Infrastruktur"* HUT ke-62 Provinsi Lampung, Dinas BMBK Provinsi Lampung, `April 2026` | Clean real-world trophy & charter photo | `public/assets/awards/bmbk-lampung-video-juara-favorit.jpg` |

## 2. Excluded Confidential / Unrelated Documents
- `Downloads/ABDM/Documents/ID Lengkap New CV 2026 Sabrian Eka Putra*.pdf` (26 pages): **Strictly excluded** from repository because pages 1–5 contain SKCK, KTP color scan, NIK, full residential street address, and wet signature. Only Page 18 (clean Dicoding SQL certificate) was extracted.
- `public/assets/Sertifikat-Sertifikat Kelulusan.pdf` & `EN New CV 2026 Sabrian Eka Putra.pdf`: Moved to gitignored `.local-originals/` so no unredacted NIK PDF or duplicate CV enters public GitHub or `dist/`.
- Unrelated marketing/work files in `Downloads/` (Pramita internal SOPs, iPhone marketing graphics, university coursework) were strictly ignored.
