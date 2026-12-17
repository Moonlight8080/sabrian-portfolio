# Visual Reference Comparison: Latasya Replication (Three Refinement Rounds)

## 1. Scope

This report compares `sabrian-portfolio` against `https://latasyaportfolio.vercel.app/` at matching viewport widths (`1440px`, `1024px`, `768px`, and `390px`).
All comparisons use freshly captured screenshots from both websites across three refinement rounds (`r1`, `r2`, and `r3`).

## 2. Side-by-Side Comparison Artifacts (`docs/qa/comparisons/`)

- `latasya-r3-hero-1440.png`
- `latasya-r3-bio-1440.png`
- `latasya-r3-marquee-1440.png`
- `latasya-r3-experience-1440.png`
- `latasya-r3-skills-1440.png`
- `latasya-r3-projects-1440.png`
- `latasya-r3-footer-1440.png`
- `latasya-r3-mobile-390.png`

## 3. Section-by-Section Parity Summary

| Section | Reference (`latasyaportfolio.vercel.app`) | Sabrian Implementation |
| :--- | :--- | :--- |
| Palette | `#150B0E` espresso burgundy, `#FDE2E8` baby blush, `#FF7597`/`#B83253` velvet rose, `#FCECEF` blush footer | Exact `#150B0E` canvas, `#FDE2E8` blush display, `#FF7597`/`#B83253` glow/rail, `#FCECEF` curved-dome footer |
| Typography | `Clash Grotesk` display, `Great Vibes` script, `Plus Jakarta Sans` UI/body, `JetBrains Mono` labels | Identical 4-font system loaded cleanly |
| Floating Nav | Fixed centered dark glass pill (`latasya.`) expanding on click + top-right `ID \| ENG` pill | Fixed centered dark glass pill (`sabrian.` with pulsing rose dot) expanding on click or scroll + top-right `ID \| ENG` pill |
| Hero & Bio | Overhead neon light-tube, trapezoidal spotlight cone, 2-line neon display headline, overlapping portrait card, coupled 3-column Bio with cursive `Hey!` and 3 glass CTAs | Identical overhead tube + feathered trapezoid cone, `HR ADMIN &` / `IT SUPPORT` neon display, overlapping portrait card, coupled 3-column Bio with cursive `Hey!`, 3D flip portrait, and `Download CV`, `View Experience`, `Explore Projects` |
| Manifesto & Marquee | Centered word-by-word scrubbed manifesto + dark plum rounded-full stadium marquee capsule | Word-by-word GSAP scrubbed manifesto (EN & ID) + sculptural stadium marquee with Sabrian's 20 verified tools |
| Experience | Cursive heading + left scroll-scrubbed glowing laser rail with bullseye nodes + stacked dark cards | Identical laser rail, bullseye nodes, and stacked `.latasya-card` panels across all 7 verified roles |
| Skills | Left glowing SVG radial curved arc with solid active number & hollow outline inactive numbers + 3 overlapping Venn discs | Identical glowing SVG arc dial (`01`–`05`), dot-on-arc alignment, stepper pill, tool logo pills (incl. `Claude`, `Google Gemini`, `Antigravity`, `Muse AI`), and 3 burgundy-to-rose Venn discs |
| Projects | 3-column desktop grid of 3D die-cut frosted-glass folders (hover lean + click open) | 3-column desktop grid of 3D frosted-glass folders holding Sabrian's 5 real project screenshots + case-study modal |
| Certifications & Awards | N/A (Sabrian additions) | Styled in the exact `.latasya-card` + cursive heading system with all 12 real certificate scans and both 2026 awards |
| Footer | Convex `#FCECEF` blush dome with `#2B0F19` ink, upward crimson glow, 4 columns, `──── ✦ ────` bar | Identical convex `#FCECEF` dome, upward crimson aurora, `sabrian.` lockup, `Email Me ↗` (`sabrian1209@gmail.com`), LinkedIn, CV PDF, and `──── ✦ ────` bar |

## 4. Three Visual Refinement Rounds

### Round 1 (`r1`) Baseline Audit
1. Headline `overflow-hidden` clipped the 6-layer neon `text-shadow` into rectangular boxes.
2. Spotlight cone used a faint ellipse instead of a trapezoidal beam anchored to the tube brackets.
3. Skills radial arc was faint and side-labels pushed Venn discs below the fold.
4. 3D folder frosted front flaps (`96px`) were too short compared to the reference (~60% height).
5. Script headings lacked neon bloom, marquee capsule was too thin, and footer crimson horizon glow was faint.

### Round 2 (`r2`) Refinements
1. Removed `overflow-hidden` from Hero headline wrappers, added trapezoidal `.hero-spotlight-cone` + upper halo, and centered the mobile subtitle.
2. Upgraded Skills SVG arc with glowing gradient stroke and compact orbital numbers (`lg:sr-only` side labels).
3. Increased 3D folder `.gf-flap` to `142px` with translucent smoked-glass gradient (`backdrop-blur-xl`).
4. Added `.font-script` blush-to-crimson neon bloom, chunkier marquee capsule (`px-8 py-6`), and stronger footer rim glow.

### Round 3 (`r3`) Final Micro-Refinements
1. Moved the orbital dot before each number in `SkillsSection.tsx` (`left-0`, `xOffset = [18, 56, 76, 56, 18]`) so every dot rides directly on the glowing SVG curve with zero text overlap.
2. Sized `.hero-spotlight-cone` to `w-[125%] max-w-none` with `filter: blur(1.5px)` so the trapezoid top matches 100% of the light-tube width at `1440px` and `390px`.
3. Raised the Footer crimson aurora height (`h-[240px]`, `pt-24`) and upward dome box-shadow (`0 -28px 100px 0px rgba(224,48,96,0.72)`).

### Round 4 (`r4`) Freebuff Completion Refinement
1. Enlarged the three overlapping operational-focus Venn discs to `186px` with a smaller overlap and removed the 3-line clamp, so all disc copy is fully readable at `1440px` and `820px`.
2. Replaced internal-sounding uppercase subtitles in Skills, Projects, Certifications, and Awards with concise natural-language subtitles in both English and Indonesian.
3. Switched section subtitles from mono uppercase micro-labels to the reference body-font style for a closer match to `latasyaportfolio.vercel.app/`.
4. Re-captured every required viewport (`1440`, `1024`, `820`, `768`, `390`, `360`) in `docs/qa/freebuff-final/` with `qa-report.json`: zero console errors, zero broken images, zero horizontal overflow.
