# Latasya Visual Reference Specification

## 1. Purpose

This document records the measured colors, typography, layout geometry, and interaction mechanics observed in a live browser on `https://latasyaportfolio.vercel.app/`.
All values come directly from Chrome DevTools computed styles and screenshots captured at `1440px`, `1024px`, `768px`, and `390px`.

## 2. Theme Support

The reference website uses one cohesive dark espresso-burgundy and blush-pink visual identity (`hasThemeToggle: false`).
The website does not provide a Light theme switcher.
Per Section 6, `sabrian-portfolio` SHALL use this single reference palette and SHALL NOT invent a separate light palette.
The website provides a top-right bilingual language pill (`ID` / `ENG`).

## 3. Observed Color Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#150B0E` | Primary page canvas |
| `--color-base` | `#1C0F13` | Secondary dark surface |
| `--bg-dark` | `#180D11` | Deep section surface |
| `--color-slope` | `#3E1622` | Volumetric spotlight midtone |
| `--accent-rose` | `#B83253` | Crimson rose horizon glow and laser rail |
| `--accent-glow` | `#FF7597` | Active dot, laser highlight, and focus glow |
| `--color-crest` | `#FDE2E8` | Display headline, cursive titles, active numbers |
| `--text-primary` | `#F8F3F1` | Primary readable body text |
| `--text-muted` | `rgba(253, 226, 232, 0.72)` | Secondary captions and metadata (`>= 9:1` on `#150B0E`) |
| `--glass-bg` | `rgba(35, 18, 24, 0.78)` | Floating pill and dark card glass surface |
| `--marquee-bg` | `rgba(30, 16, 21, 0.94)` | Stadium technology marquee capsule |
| `--card-gradient` | `linear-gradient(160deg, rgba(38, 19, 26, 0.92), rgba(26, 13, 18, 0.96))` | Experience and project card surface |
| `--border-light` | `rgba(253, 226, 232, 0.12)` | Subtle card and pill borders |
| `--border-strong` | `rgba(253, 226, 232, 0.24)` | Active and interactive borders |
| `--footer-bg` | `#FCECEF` | Inverted high-contrast blush-pink footer dome |
| `--footer-ink` | `#2B0F19` | Deep burgundy-black footer ink (`14.5:1` on `#FCECEF`) |

## 4. Observed Typography

| Role | Font Family | Size / Weight | Line Height / Tracking |
| :--- | :--- | :--- | :--- |
| Hero Display (`h1`) | `Clash Grotesk` | `clamp(2.4rem, 8.2vw, 8.2rem)` (`118px` at `1440px`), `800` | `0.95` / `-0.03em` |
| Cursive Section Headings | `Great Vibes` | `clamp(2.4rem, 6.2vw, 5.2rem)`, `400` | `1.1` / `0` |
| Manifesto Statement | `Plus Jakarta Sans` | `clamp(2rem, 4.5vw, 3.8rem)`, `700` | `1.25` / `-0.035em` |
| UI and Body Copy | `Plus Jakarta Sans` | `14px`–`16px`, `400`–`700` | `1.6` / normal |
| Micro-Labels and Dates | `JetBrains Mono` | `11px`–`12px`, `500`–`600` | `1.3` / `0.08em`–`0.14em` |

## 5. Observed Layout Proportions and Motion Mechanics

1. **Floating Navigation Pill:** Fixed at top center (`top: 20px`). Compact default state shows lowercase brand mark (`sabrian.`) with a breathing `#FF7597` period dot. Clicking the brand pill or scrolling expands the same pill horizontally to reveal the navigation links (`About`, `Experience`, `Skills`, `Projects`, `Contact`) with a sliding active pill indicator. A separate top-right `ID | ENG` language capsule sits in the hero header.
2. **Hero and Coupled Bio Section:**
   - Top horizontal neon light-tube bar projects a trapezoidal pink-burgundy volumetric spotlight cone downward over the Hero.
   - Massive two-line solid `#FDE2E8` `Clash Grotesk` headline (`HR ADMIN &` / `IT SUPPORT`) with layered blush-to-burgundy neon `text-shadow`.
   - Centered overlapping portrait card (`220×290px` desktop, `170×230px` mobile, `border-radius: 22px`) overlaps the bottom ~40% of line 2.
   - Scrolling from Hero into Bio drives a GSAP `ScrollTrigger` 3D card transition (`rotateY(180deg)` flip + scale up to `~300×395px`) revealing Sabrian's real studio portrait flanked by cursive `Hey!` + intro copy (left) and biographical context + 3 glass CTA pills (`Download CV`, `View Experience`, `Explore Projects`) (right).
3. **Word-by-Word Manifesto:** Centered large `Plus Jakarta Sans` statement (`max-width: 960px`) where GSAP `ScrollTrigger` scrubs each word from muted dusty rose to luminous `#F8F3F1` with subtle blush glow.
4. **Technology Marquee Strip:** Full-width rounded stadium capsule (`max-width: 1240px`, `border-radius: 9999px`, `rgba(30,16,21,0.94)`) with `12%` edge alpha masks and an infinite horizontal stream of monochrome blush-white tool pills (`16px` icon + `13.5px` label).
5. **Experience Vertical Timeline:** Cursive `Work Experience` heading + `[Explore Skills ↗]` button. Left `54px` vertical rail with scroll-scrubbed glowing `#FF7597 -> #FFFFFF` laser fill, beacon dot, and circular bullseye nodes (`20×20px`) paired with stacked dark rounded cards (`border-radius: 22px`, `padding: 36px 34px`).
6. **Skills Radial Curved-Arc Dial:** Unboxed 2-column layout (`320px` left arc dial + `1fr` right stage). Numbers `01`–`05` sit along a thin SVG circular arc; active number is `60px` solid `#FDE2E8` with blush glow, inactive numbers are `38px` hollow outline (`-webkit-text-stroke: 1.5px rgba(253,226,232,0.45)`), plus bottom stepper `^ 01 / 05 v`. Right stage displays tool logo pills and 3 overlapping circular operational-focus Venn discs graded from deep burgundy to soft blush rose.
7. **Projects 3-Column 3D Frosted-Glass Folders:** `repeat(3, 1fr)` desktop grid (`gap: 24px`) of dark rounded cards (`border-radius: 20px`) housing interactive 3D die-cut frosted-glass folders with colored back tabs, peeking real project screenshots, hover lean (`rotateX(-11deg)` + sheet lift), click-to-open flap (`rotateX(-24deg)`), monochrome tech pills, and `[View Details ↗]` modal trigger.
8. **Certifications and Awards:** Styled in the exact same dark espresso-burgundy glass card system with cursive headings, uncropped document scans, category filters, and lightbox preview modals.
9. **Curved-Dome Blush Footer:** Full-width convex dome (`border-top-left-radius: 50% 85px; border-top-right-radius: 50% 85px`) in `#FCECEF` with `#2B0F19` ink, crowned by an upward crimson-rose radial glow, 4-column grid (`sabrian` + bio + dark pill `Email Me ↗`, `EXPLORE`, `CONNECT`, `RESOURCES`), and `──── ✦ ────` bottom ornament.

## 6. Captured Reference Screenshots (`docs/qa/ref-latasya/`)

- `ref-1440-hero.png`, `ref-1440-nav-expanded.png`, `ref-1440-bio.png`, `ref-1440-manifesto.png`, `ref-1440-marquee.png`, `ref-1440-experience.png`, `ref-1440-skills.png`, `ref-1440-projects.png`, `ref-1440-footer.png`
- `ref-1024-hero.png`, `ref-768-hero.png`, `ref-390-hero.png`
