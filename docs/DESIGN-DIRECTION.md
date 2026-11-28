# Creative Direction & Visual System — Sabrian Eka Putra

- **Positioning:** Human Resources Administrator & IT Support | Information Systems Graduate | Data & Operations Enthusiast
- **Preferred Name:** Rian (He/Him)
- **Central Narrative:** *"I connect people, processes, data, and technology to make everyday operations work better."*
- **Recurring Personal Tagline:** *"Your expectations are my daily side quests."*

---

## 1. Visual Language: High-Contrast Editorial Rhythm

Rather than a monotonous single-background template, the page alternates cleanly between dark studio ink bands and crisp warm-white editorial spreads:

| Section | Surface Token | Hex | Motion & Visual Character |
|---|---|---|---|
| **00. Header & Hero** | Midnight Ink | `#0B1220` | Dramatic 8-beat choreographed opening, oversized `Space Grotesk` mask reveal, `Instrument Serif` italic tagline, asymmetric 4:5 portrait frame |
| **00B. Kinetic Statement** | Deep Charcoal | `#111827` | Four distinct typographic entrances (`PEOPLE.`, `PROCESSES.`, `DATA.`, `TECHNOLOGY.`) + word-by-word central narrative reveal |
| **01. About Me** | Warm White | `#F5F6F8` | Magazine spread with serif pull-quote, 5-paragraph story, subtle desktop parallax portrait |
| **02. Highlights** | Midnight Ink | `#0B1220` | Energetic, data-driven 4-metric band (`600+`, `30%`, `82%`, `30%`) with 700ms count-up & SVG line draws |
| **03. Career Journey** | Warm White | `#F5F6F8` | Scroll-linked vertical spine timeline, asymmetric desktop alternating chapters, progressive disclosure & visual lightbox |
| **04. Core Expertise** | Deep Charcoal | `#111827` | Interactive keyboard-accessible domain tab switcher + Overview (All 6) toggle |
| **05. Education & Leadership** | Warm White | `#F5F6F8` | UIN Raden Intan Lampung monograph, activities & societies, plus KKN 2022 / HIMA Events gallery |
| **06. Certifications** | Midnight Ink | `#0B1220` | Asymmetric 12-column editorial gallery for all 9 certificates with keyboard Lightbox navigation |
| **07. Selected Work** | Warm White | `#F5F6F8` | Curated future-ready gallery architecture (zero fabricated projects) |
| **08. Languages** | Warm Surface | `#ECEEF2` | Crisp typographic band (Indonesian Native · English Intermediate / TOAFL EPT-510) |
| **09. Contact & Footer** | Midnight Ink | `#0B1220` | Concluding SVG line draw, LinkedIn primary card, ready-to-populate Email/CV slots, and signature tagline |

---

## 2. Typography Pairing (`next/font/google`)

- **Display (`--font-display`):** `Space Grotesk` (`400`, `500`, `600`, `700`) — geometric authority for oversized hero/section headlines and numeric metrics.
- **Editorial Serif (`--font-serif`):** `Instrument Serif` (`400` normal & italic) — personal warmth for pull-quotes and *"Your expectations are my daily side quests."*
- **Body & UI (`--font-sans`):** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) — effortless scanning for HR/IT recruiters.

---

## 3. Reusable Native Motion System (`src/components/motion/`)

- `MotionProvider`: tracks `prefers-reduced-motion: reduce`, compact viewports (`max-width: 767px`), and coarse touch pointers.
- `ScrollProgress`: passive `requestAnimationFrame` scaleX hairline bar.
- `Reveal`, `TextReveal`, `LineDraw`, `ImageReveal`, `CountUp`, `Lightbox`.
- Zero external heavy animation dependencies (`gsap`, `three`, `lottie`, `lenis`, `framer-motion` omitted intentionally to keep client bundle lean and performance fast).
