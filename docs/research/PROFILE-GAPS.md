# Profile Gaps & Data Integrity Notes

- **Last Updated:** 2026-11-28

## 1. Flagged Date Inconsistency (Preserved Without Guessing)
1. **Career Transition (`Oct 2024 – Oct 2025`) vs. TOMORO COFFEE (`Oct 2024 – Oct 2025`)**:
   - The supplied CV notes a Career Transition period overlapping identically with the full-time Business Development Operations role at TOMORO COFFEE.
   - Per integrity rules, **no separate career-break event** was created in the main career timeline, and no corrected dates were invented. Confirm the intended dates before adding a separate entry if needed.
2. **KKN Year (`KKN 2022` vs. 2023 DPL Report)**:
   - The client brief specifies `Community Service Program Coordinator — KKN 2022` under Education & Leadership, which is published verbatim. Earlier public search found a 2023 UIN RIL DPL report for Group 90; if both refer to different phases or cohorts, verify at your convenience.

## 2. Pending Media & Optional Contact Slots (Ready Without Code Edits)
- Personal portraits (`profile-main.webp`, `profile-secondary.webp`)
- Genuine organization & university logos (`public/assets/logos/*.svg`)
- Experience & leadership photographs (`public/assets/experience/`, `public/assets/gallery/`)
- All 9 certificate scans (`public/assets/certificates/cert-01` .. `cert-09`)
- Optional real project case studies (`src/content/profile.ts` -> `projects[]` + `public/assets/projects/`)
- Optional public contact email (`src/content/profile.ts` -> `contact.email`)
- Optional downloadable CV (`public/assets/cv/sabrian-eka-putra-cv.pdf`)

See `ASSET_GUIDE.md` for exact filenames and dimensions.
