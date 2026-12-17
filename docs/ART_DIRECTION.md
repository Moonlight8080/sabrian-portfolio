# Art Direction Specification: Editorial Technology, Electric Cobalt, and Graphite Ink

## 1. Purpose

This document defines the visual system, typography, brand lockups, anti-slop constraints, and motion scenes for `sabrian-portfolio`.

## 2. Color System

Neutral paper and graphite surfaces SHALL carry the page layout.
Electric cobalt SHALL act only as a controlled accent for primary actions, active states, and structural indicators.

### 2.1 Light Theme

| Token | Value | Usage | Contrast Verification |
| :--- | :--- | :--- | :--- |
| `--canvas` | `#F4F4F2` | Primary page canvas | Base |
| `--surface` | `#FAFAF8` | Alternate section surface | Base |
| `--surface-raised` | `#FFFFFF` | Framed media and modals | Base |
| `--text` | `#17191E` | Primary headings and body copy | `16.4:1` on `#F4F4F2` |
| `--muted` | `#737780` | Reference muted token | Large text / strokes |
| `--muted-readable` | `#575B64` | Small captions and labels | `6.1:1` on `#F4F4F2` |
| `--primary` | `#0736FE` | Cobalt accent and primary CTA | `7.1:1` with `#FFFFFF` |
| `--accent-soft` | `#E6EBFF` | Subtle active tint | Accent background |
| `--border` | `#DCDDDF` | Structural hairlines | Divider |

### 2.2 Dark Theme

| Token | Value | Usage | Contrast Verification |
| :--- | :--- | :--- | :--- |
| `--canvas` | `#111216` | Primary dark canvas | Base |
| `--surface` | `#181A20` | Alternate dark section surface | Base |
| `--surface-raised` | `#22252D` | Modals and elevated frames | Base |
| `--text` | `#F4F5F2` | Primary headings and body copy | `17.1:1` on `#111216` |
| `--muted` | `#A4A8B1` | Secondary labels and captions | `7.4:1` on `#181A20` |
| `--primary` | `#4D6BFF` | Large display accent and active rail | `4.4:1` on `#111216` (large) |
| `--accent` | `#7A92FF` | Small inline accent links | `5.6:1` on `#181A20` |
| `--accent-solid` | `#1F47F5` | Solid CTA buttons with white text | `5.2:1` with `#FFFFFF` |
| `--accent-soft` | `#1A2650` | Subtle dark active tint | Accent background |
| `--border` | `#30333C` | Structural hairlines | Divider |

## 3. Brand Identity

1. The site SHALL keep the original `SEP` architectural monogram in Graphite Ink and Electric Cobalt.
2. The compact floating navigation and footer lockup SHALL display lowercase `sabrian.` with an Electric Cobalt final period.
3. The full editorial wordmark SHALL display `SABRIAN EKA PUTRA`.
4. The favicon (`public/icon.svg`) SHALL match the Graphite Ink and Electric Cobalt `SEP` monogram.

## 4. Anti-Slop Design Rules

The implementation SHALL enforce these constraints:

- Remove blue dashboard surfaces and glowing neon borders.
- Remove decorative kickers above every section heading.
- Remove repeated identical rounded cards across sections.
- Remove die-cut folder cards from the project showcase.
- Remove excessive nested pill badges.
- Keep all real photographs, 12 verified certificates, 2 verified 2026 awards, and factual copy intact.

## 5. Motion Architecture (GSAP and ScrollTrigger)

GSAP (`3.15.1`) and `ScrollTrigger` SHALL drive all 11 motion scenes:

1. Hero entrance choreography.
2. Headline clip-mask reveal (`HR ADMIN &` / `IT SUPPORT`).
3. Portrait entrance scale and unmask.
4. Scroll-driven Hero transition (headline separation, portrait scale and radius morph, canvas tone transition).
5. Single persistent floating navigation morph (`compact` at top to `expanded` on scroll).
6. Word-by-word scroll-scrubbed Manifesto reveal.
7. Experience vertical timeline cobalt progress line draw.
8. Experience entry staggered reveal and node activation.
9. Large numbered skill domain panel transition.
10. Desktop pointer-based subtle 3D tilt on project cards (disabled on touch devices).
11. Accessible case-study and document preview modal transition.

Every scene SHALL clean up inside `gsap.context()` on unmount.
Every scene SHALL render content in its normal visible state when `prefers-reduced-motion: reduce` is active.
