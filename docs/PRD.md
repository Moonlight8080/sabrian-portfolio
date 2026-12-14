# Product Requirements Document (PRD) — Sabrian Portfolio Rebuild

**Version:** 2.0  
**Owner:** Sabrian Eka Putra (Rian)  
**Target Artifact:** `C:\Users\Sabrian Eka Putra\sabrian-portfolio`

---

## 1. Product Vision
Create a distinctive, world-class personal portfolio website for **Sabrian Eka Putra (Rian)** combining **Premium Editorial Design** with **Modern Personal Technology Portfolio** craftsmanship. The site must communicate his real multidisciplinary value across **Human Resources Administration**, **IT Support**, **HRIS/HRMS**, **Information Systems**, and **Data & Operations** — without exaggerating seniority or fabricating unverified claims.

## 2. Target Audience
- HR Managers & Talent Acquisition Leads evaluating HR Administration / HRIS / People Operations candidates.
- IT & Operations Managers seeking adaptable Information Systems graduates who bridge people, processes, and internal tools.
- Project Coordinators & Collaborators across healthcare, government statistics, retail operations, and education.

## 3. Personal Brand Positioning
- **Full Name:** Sabrian Eka Putra (Preferred: Rian, He/Him)
- **Location:** Bandar Lampung, Lampung, Indonesia
- **Headline:** Human Resources Administrator & IT Support | Information Systems Graduate | Data & Operations Enthusiast
- **Tagline:** *"Your expectations are my daily side quests."*
- **Central Narrative:** *"I connect people, processes, data, and technology to make everyday operations work better."*

## 4. User Journey & Sitemap
Single-page editorial flow with sticky section navigation and accessible detail modals:
1. **Hero / Personal Introduction (`#home`)** — Editorial typography, positioning, tagline, primary CTAs, replaceable professional male placeholder portrait.
2. **About Me (`#about`)** — Authentic narrative + 4 verified operational impact metrics (`600+`, `30%` BPS e-filing retention, `82%` archive accuracy, `30%` documentation efficiency).
3. **Experience (`#experience`)** — Interactive reverse-chronological career timeline covering all 7 verified roles with expandable detail disclosure.
4. **Selected Projects (`#projects`)** — Filterable showcase of 5 verified operational/systems initiatives with interactive Case Study modal.
5. **Skills & Expertise (`#skills`)** — Interactive category tabs across 6 domains (HR & Admin, IT Support, Data Analysis & Visualization, Software Engineering & System Analysis, Database Management, Tools & Productivity) with practice levels — zero arbitrary percentage bars.
6. **Education, Leadership & Certifications (`#education`)** — UIN Raden Intan Lampung (S.Kom / Sistem Informasi, 2020–2025), 2 leadership roles, languages, and all 9 verified certifications with interactive detail modal.
7. **Contact (`#contact`)** — LinkedIn primary channel + honest validated inquiry brief composer (Copy & Open LinkedIn / optional `mailto:`).
8. **Footer** — Dynamic copyright year, minimal navigation, LinkedIn link, back-to-top button.

## 5. Functional Requirements
- **FR-01 Light & Dark Mode:** Independently crafted themes, system preference detection on first visit, zero-FOUC `<head>` initialization, `localStorage` persistence, accessible toggle in header & mobile menu.
- **FR-02 Bilingual ID & EN:** 100% translated Bahasa Indonesia and English across all UI labels, headings, descriptions, modals, validation messages, and `<title>` / `<meta description>` / `<html lang>`. Persisted in `localStorage`.
- **FR-03 Replaceable Portrait:** Local male professional placeholder portrait clearly labeled as placeholder in data config (`src/data/profileConfig.ts`), replaceable by overwriting one file in `public/assets/profile/`.
- **FR-04 Interactive UX:** Active section indicator, smooth scrolling, mobile drawer, project category filtering, project & certificate modals with Escape/backdrop close & focus management, light scroll reveals respecting `prefers-reduced-motion`, back-to-top button.
- **FR-05 Honest Contact Form:** Client-side validation with clear error messages, sanitized brief preview, Copy-to-Clipboard + LinkedIn redirect, optional `mailto:` via `VITE_CONTACT_EMAIL`. Never claims server-side delivery.

## 6. Non-Functional Requirements
- **Accessibility:** WCAG 2.2 AA compliance (0 `axe-core` violations in both Light and Dark modes), keyboard navigable, visible focus rings, `>= 4.5:1` contrast, descriptive `alt` text, `prefers-reduced-motion` support.
- **Performance:** Lightweight static Vite bundle, self-hosted `.woff2` fonts, optimized `.webp` images with explicit dimensions and lazy loading below the fold, zero unnecessary runtime dependencies.
- **Security:** Zero secrets/API keys in source, zero `dangerouslySetInnerHTML`, safe URL validator (`https:`/`mailto:` only), `rel="noopener noreferrer"` on external links, production security headers documented and provided in `.htaccess`.
- **SEO:** Semantic HTML5 landmarks, unique `<title>`, meta description, Open Graph & Twitter Card metadata, `robots.txt`, `sitemap.xml`, valid Schema.org `Person` JSON-LD.
- **Deployment:** `npm run build` outputs clean static `dist/` ready for shared/static hosting.
