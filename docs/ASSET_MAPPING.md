# Centralized Asset Mapping — `sabrian-portfolio`

All active public assets are registered in `src/data/assetManifest.ts` with URI-encoded paths and explicit `object-fit` / aspect-ratio rules.

| Section | Asset Path (`public/...`) | Subject & Render Rule |
| :--- | :--- | :--- |
| **Brand Favicon** | `public/icon.svg` | Custom `SEP` Blue Connected-Systems monogram SVG |
| **Hero Portrait** | `public/assets/profile/1000001407-opt.webp` (+ `.png` master) | Real formal studio portrait of Sabrian (`aspect-[4/5] object-cover object-[50%_24%]`) |
| **Public CV Download** | `public/assets/documents/cv-sabrian-eka-putra.pdf` | Latest complete 2-page 2026 CV (copied from `ID New CV 2026 Sabrian Eka Putra.pdf`; zero NIK/KK/address/signature) |
| **Project 1 (BPS Portal)** | `public/assets/editorial/LPNK Digital e-Filing PPID Portal Support-opt.webp` (+ `.png`) | Real BPS Lampung portal screenshot (`object-cover object-top`) |
| **Project 2 (BPS FASIH)** | `public/assets/editorial/Economic Census 2026 SE2026 Field Data Digitization-opt.webp` (+ `.png`) | Official BPS FASIH platform showcase (`object-contain bg-[#f8fafc] p-1.5`) |
| **Project 3 (BJF)** | `public/assets/editorial/Archive Standardization Visual Reporting Workflow.webp` | Analytics reporting workspace (`object-cover`) |
| **Project 4 (Al Azhar)** | `public/assets/editorial/tech-infrastructure.webp` | IT hardware/infrastructure (`object-cover`) |
| **Project 5 (TOMORO)** | `public/assets/editorial/operations-office.webp` | Business operations workspace (`object-cover`) |
| **Education Crest** | `public/assets/editorial/logo uin.jpg` | Official UIN Raden Intan Lampung emblem (`bg-white object-contain`) |
| **Certifications (12/12 Visual)** | `public/assets/certificates/*.jpg` (10 uploaded + `sertifikat_bps_mooc_se2026.jpg` [NIK redacted] + `sertifikat_course_Belajar Dasar SQL-1.jpg`) | All 12 verified certificates rendered uncropped (`aspect-[1.42/1] object-contain`) with wide lightbox preview |
| **Awards & Recognition (2)** | `public/assets/awards/bps-se2026-video-juara-1.jpg` & `public/assets/awards/bmbk-lampung-video-juara-favorit.jpg` | Verified 2026 BPS Lampung 1st Place charter & Dinas BMBK Lampung Favorite Winner trophy/charter photo |
