# Design System — Editorial Tech Portfolio

## 1. Visual Direction
**Premium Editorial + Modern Personal Technology Portfolio.**  
Asymmetric editorial rhythm, deliberate typography hierarchy, restrained hairline borders, generous whitespace, and tactile micro-interactions. Explicitly avoids generic AI SaaS templates, heavy gradients, pervasive glassmorphism, card walls, glowing circles, and emoji icons.

## 2. Independent Dual Theme Tokens (`src/styles/tokens.css`)

### Light Mode (`:root` — Warm Editorial Paper)
| Token | Value | Role / Contrast Notes |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F7F6F2` | Warm paper primary canvas |
| `--bg-surface` | `#FFFFFF` | Elevated cards, modals, header surface |
| `--bg-subtle` | `#EFECE6` | Subtle editorial band & tag surface |
| `--text-primary` | `#0F172A` | Deep slate ink (`16.5:1` on canvas) |
| `--text-secondary` | `#334155` | Body paragraphs (`9.7:1` on canvas) |
| `--text-muted` | `#525D70` | Captions, dates, metadata (`6.0:1` on canvas) |
| `--border-subtle` | `#E2DED6` | Hairline editorial rules |
| `--border-strong` | `#C7C1B6` | Interactive & hover borders |
| `--accent` | `#1D4ED8` | Primary interactive cobalt (`6.4:1` on paper, `6.7:1` on white) |
| `--accent-hover` | `#1E40AF` | Hover state (`8.2:1`) |
| `--accent-contrast` | `#FFFFFF` | Text on accent buttons (`6.7:1`) |
| `--accent-soft` | `rgba(29, 78, 216, 0.08)` | Subtle active pills & badges |

### Dark Mode (`[data-theme="dark"]` — Midnight Ink)
| Token | Value | Role / Contrast Notes |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0B0F17` | Deep midnight ink primary canvas |
| `--bg-surface` | `#121824` | Elevated cards, modals, header surface |
| `--bg-subtle` | `#182132` | Subtle band & tag surface |
| `--text-primary` | `#F1F5F9` | Crisp off-white ink (`16.8:1` on canvas) |
| `--text-secondary` | `#CBD5E1` | Body paragraphs (`12.4:1` on canvas) |
| `--text-muted` | `#94A3B8` | Captions, dates, metadata (`7.1:1` on canvas) |
| `--border-subtle` | `#232E42` | Hairline editorial rules |
| `--border-strong` | `#334155` | Interactive & hover borders |
| `--accent` | `#3B82F6` | Luminous cobalt interactive (`5.4:1` on canvas) |
| `--accent-hover` | `#60A5FA` | Hover state (`7.8:1` on canvas) |
| `--accent-contrast` | `#FFFFFF` | Text on `#2563EB` solid button (`5.2:1`) |
| `--accent-solid` | `#2563EB` | Solid CTA fill in dark mode for `>= 5.1:1` white text |
| `--accent-soft` | `rgba(59, 130, 246, 0.14)` | Subtle active pills & badges |

## 3. Typography System (Self-Hosted `.woff2`)
- **Display Sans (`--font-display`):** `Space Grotesk` — bold headlines, section titles, navigation brand, metric numbers.
- **Editorial Serif (`--font-serif`):** `Instrument Serif` (regular & italic) — expressive editorial accents, tagline quotes, narrative pull-quotes.
- **Body Sans (`--font-body`):** `Plus Jakarta Sans` — readable paragraphs, labels, buttons, form controls (`16px` base, `1.65` line-height).

## 4. Motion & Accessibility Principles
- CSS-first transitions (`180ms–320ms cubic-bezier(0.22, 1, 0.36, 1)`).
- Light IntersectionObserver reveal (`Reveal.tsx`) that stays visible by default when JS is disabled or `prefers-reduced-motion: reduce` is active.
- Minimum `44px` touch target height on interactive controls; visible `2px` focus-visible outline using `--accent`.
