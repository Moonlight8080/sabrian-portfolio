# Visual Reference Comparison and Refinement Log

## 1. Scope

This report compares the local redesign of `sabrian-portfolio` against the primary visual reference (`https://latasyaportfolio.vercel.app/`).
The comparison covers 6 viewport widths (`360px`, `390px`, `768px`, `820px`, `1024px`, `1440px`), 9 sections, 6 side-by-side comparison composites, 1 scroll video recording, and 2 visual refinement rounds.

## 2. Visual Artifacts

### 2.1 Round 2 Local Screenshots (`docs/qa/unslop-screenshots/round2/`)

1. `01-hero-1440.png` — Desktop Hero at `scrollY = 0` with compact `sabrian.` floating pill.
2. `02-hero-after-scroll-1440.png` — Desktop Hero after scroll (`scrollY = 320`) with expanded 5-link pill, shifted headline, and scaled portrait.
3. `03-manifesto-1440.png` — Word-by-word scroll-scrubbed Manifesto.
4. `04-experience-1440.png` — Vertical cobalt timeline with active node and open hairline rows.
5. `05-skills-1440.png` — Large numbered `01`–`05` skill navigation with `05 AI Tools & Workflows` active.
6. `06-projects-1440.png` — Two-column editorial project grid with real screenshots.
7. `07-certifications-1440.png` — Twelve verified certificate scans.
8. `08-awards-1440.png` — Two verified 2026 provincial awards.
9. `09-footer-1440.png` — Direct email contact and inverted curved-horizon footer.
10. `10-hero-dark-1440.png` — Dark theme (`#111216`) Hero composition.
11. `vp-360.png`, `vp-390.png`, `vp-768.png`, `vp-820.png`, `vp-1024.png` — Responsive matrix captures.

### 2.2 Side-by-Side Reference Comparisons (`docs/qa/comparisons/`)

- `round2-compare-hero-1440.png`
- `round2-compare-experience-1440.png`
- `round2-compare-skills-1440.png`
- `round2-compare-projects-1440.png`
- `round2-compare-footer-1440.png`
- `round2-compare-mobile-390.png`

### 2.3 Scroll Recording (`docs/qa/recordings/`)

- `portfolio-scroll-round1.webm` (Round 1 baseline recording)
- `portfolio-scroll-round2.webm` (Round 2 verified recording)

## 3. Structural Comparison Against Reference

| Section | Reference Pattern (`latasyaportfolio.vercel.app`) | Sabrian Portfolio Implementation |
| :--- | :--- | :--- |
| Floating Navigation | Single centered floating pill with lowercase brand mark | Single persistent pill (`sabrian.` with cobalt dot) that morphs from compact to 5-link expanded state on scroll |
| Hero | Dominant two-line display headline with overlapping centered portrait | Full-screen `HR ADMIN &` (solid) + `IT SUPPORT` (outline) headline with unclipped portrait overlap, 3 CTAs, and GSAP scroll transform |
| Manifesto | Large centered statement with word-by-word scroll contrast | Exact EN and ID manifesto sentences scrubbed word-by-word via GSAP `ScrollTrigger` at WCAG 2.2 AA contrast |
| Technology Strip | Horizontal scrolling verified tool strip | Flat architectural strip with consistent `20px` authentic SVG logos, zero nested pill clutter, and reduced-motion fallback |
| Experience | Left vertical scroll-drawn progress rail with circular nodes | Scroll-scrubbed Electric Cobalt rail with open hairline-divided rows across all 7 verified experiences |
| Skills | Large numbered domain switcher with active solid and inactive outline numbers | Large `01`–`05` cobalt/outline selector with GSAP panel transitions and dedicated `AI Tools & Workflows` group |
| Projects | Card showcase with hover motion and detail modal | Two-column editorial grid on desktop (one column on mobile), desktop-only pointer tilt, zero folder cards, and accessible case-study modal |
| Footer | High-contrast inverted curved-horizon 4-column footer | Inverted Graphite/Paper curved-horizon footer with `sabrian.` lockup, `Email Me`, `Explore`, `Connect`, and `Resources` |

## 4. Refinement Rounds

### 4.1 Refinement Round 1 Findings

1. Floating navigation links placed `Projects` before `Skills`, and the section spy dropped tall sections during scroll.
2. At `1024×768`, the Hero bottom action rail sat below the initial fold; at `360px` and `390px`, the portrait overlapped too high across `IT SUPPORT`.
3. Featured project `01` had unused vertical space in the right column and cropped the left edge of the BPS portal header.
4. Active tab `05` in Skills needed stronger row grounding and sticky panel alignment.
5. The vertical `Juara Favorit` award photo created white sidebars next to the landscape `Juara 1` charter.

### 4.2 Refinement Round 2 Changes and Verification

1. Updated `src/hooks/useActiveSection.ts` to deterministic scroll-position tracking and reordered `Header.tsx` links to `About · Experience · Skills · Projects · Contact` — **PASS**.
2. Tightened Hero vertical rhythm at `lg` and softened mobile portrait negative margin (`-mt-2`) so all 3 CTAs fit above the fold at `1024×768` and `IT SUPPORT` remains clear at `360px` and `390px` — **PASS**.
3. Added concise verified outcome text and `md:self-center` to the featured project column and changed `bpsPortal.fit` to `"contain"` in `src/data/assetManifest.ts` — **PASS**.
4. Added subtle active-row background tint and `lg:sticky lg:top-28` to the Skills detail panel — **PASS**.
5. Unified Awards media containers with `bg-[var(--bg-subtle)]` soft mats and `aspect-[4/3]` framing — **PASS**.
