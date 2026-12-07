# Navkriti AI — Enterprise Website Design System

**Source:** Google Stitch Project `Navkriti AI Enterprise Website` (`projects/1835513638583515930`)  
**Total Screens Audited:** 53 screens (26 Desktop at `2560px` width, 26 Mobile at `780px` width, plus 1 draft `1280x1024` screen)  
**Color Mode:** Light-first (`LIGHT`, variant `FIDELITY`)

---

## 1. Brand & Visual Direction

This design system embodies a **Swiss-inspired editorial enterprise technology aesthetic**, built for **Navkriti AI** — a global AI consulting, custom technology engineering, and digital transformation partner.

- **Audience:** CTOs, VP-level engineering leaders, clinic/business directors, and enterprise decision-makers seeking dependable, custom-built AI systems rather than hype.
- **Visual Language:** Minimalist and modern corporate — generous whitespace, strict grid alignment, realistic product interface previews, crisp `1px` architectural borders, and purposeful accentuation.
- **Anti-patterns to Avoid:** Generic AI tropes (glowing robots, neon gradients, excessive glassmorphism, stock clichés).

---

## 2. Color Palette & Semantic Roles

The visual distribution follows a strict **70 / 20 / 10** ratio:
- **70%** White & neutral surfaces
- **20%** Deep Indigo & Midnight dark editorial surfaces
- **10%** Saffron Orange high-priority conversion accents

### 2.1 Core Brand & Editorial Tokens

| Role | Token Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Brand Primary** | `--color-brand-primary` | `#1E1B4B` | Deep Indigo — primary brand actions, key structural headers, dark-surface bands |
| **Brand Primary Deep** | `--color-primary` | `#070235` | Highest-contrast indigo for display emphasis and primary dark fills |
| **Brand Secondary (Accent)** | `--color-brand-secondary` | `#F97316` | Saffron Orange — high-priority CTAs, active indicators, critical status highlights |
| **Brand Secondary Container** | `--color-secondary-container` | `#FD761A` | Saturated orange accent surface |
| **Brand Secondary Dark** | `--color-secondary` | `#9D4300` | High-contrast accessible orange for text/icons on light surfaces (WCAG AA) |
| **Brand Tertiary (Midnight)** | `--color-brand-tertiary` | `#0F172A` | Deep-contrast editorial bands, code/terminal previews, dark product showcases |
| **Brand Tertiary Deep** | `--color-tertiary` | `#030A1D` | Deepest midnight canvas |
| **Neutral Slate** | `--color-brand-neutral` | `#64748B` | Secondary copy, metadata, subtle iconography |
| **Canvas White** | `--color-canvas-white` | `#FFFFFF` | Primary page canvas & card surface (`surface-container-lowest`) |
| **Canvas Light** | `--color-canvas-light` | `#F8FAFC` | Alternating light editorial band background |
| **Canvas Surface** | `--color-surface` | `#F8F9FF` | Cool-tinted primary page background |
| **Text Primary** | `--color-text-primary` | `#111827` | Primary headings & body copy |
| **On-Surface Ink** | `--color-on-surface` | `#0B1C30` | High-contrast ink on cool surfaces |
| **On-Surface Variant** | `--color-on-surface-variant` | `#47464F` | Supporting text on surface containers |
| **Border Default** | `--color-border` | `#E2E8F0` | Crisp `1px` structural dividers and card outlines |
| **Border Subtle (Dark Band)** | `--color-border-dark` | `#1E293B` | `1px` borders on `#0F172A` dark surfaces |
| **Border Input Control** | `--color-border-control` | `#CBD5E1` | Checkbox & radio `1.5px` default border |
| **Tinted Surface — Indigo** | `--color-tint-indigo` | `#EEF2FF` | Callout backgrounds, info badges, focus ring halo |
| **Tinted Surface — Orange** | `--color-tint-orange` | `#FFF7ED` | Highlight/status badges, warm callouts |

### 2.2 Complete Stitch Material Tonal System (`namedColors`)

| Token | Hex | Token | Hex |
| :--- | :--- | :--- | :--- |
| `surface` | `#f8f9ff` | `primary` | `#070235` |
| `surface-bright` | `#f8f9ff` | `on-primary` | `#ffffff` |
| `surface-dim` | `#cbdbf5` | `primary-container` | `#1e1b4b` |
| `surface-container-lowest` | `#ffffff` | `on-primary-container` | `#8683ba` |
| `surface-container-low` | `#eff4ff` | `inverse-primary` | `#c4c1fb` |
| `surface-container` | `#e5eeff` | `primary-fixed` | `#e3dfff` |
| `surface-container-high` | `#dce9ff` | `primary-fixed-dim` | `#c4c1fb` |
| `surface-container-highest` | `#d3e4fe` | `on-primary-fixed` | `#181445` |
| `surface-variant` | `#d3e4fe` | `on-primary-fixed-variant` | `#444173` |
| `surface-tint` | `#5b598c` | `secondary` | `#9d4300` |
| `on-surface` | `#0b1c30` | `on-secondary` | `#ffffff` |
| `on-surface-variant` | `#47464f` | `secondary-container` | `#fd761a` |
| `inverse-surface` | `#213145` | `on-secondary-container` | `#5c2400` |
| `inverse-on-surface` | `#eaf1ff` | `secondary-fixed` | `#ffdbca` |
| `background` | `#f8f9ff` | `secondary-fixed-dim` | `#ffb690` |
| `on-background` | `#0b1c30` | `on-secondary-fixed` | `#341100` |
| `outline` | `#787680` | `on-secondary-fixed-variant` | `#783200` |
| `outline-variant` | `#c8c5d0` | `tertiary` | `#030a1d` |
| `error` | `#ba1a1a` | `on-tertiary` | `#ffffff` |
| `on-error` | `#ffffff` | `tertiary-container` | `#192135` |
| `error-container` | `#ffdad6` | `on-tertiary-container` | `#8188a0` |
| `on-error-container` | `#93000a` | `tertiary-fixed` | `#dae2fd` |
| `tertiary-fixed-dim` | `#bec6e0` | `on-tertiary-fixed` | `#131b2e` |
| `on-tertiary-fixed-variant` | `#3f465c` | | |

---

## 3. Typography

Three Google Fonts loaded via `next/font/google`:
- **Headings / Display:** `Plus Jakarta Sans` (weights `600`, `700`)
- **Body / UI:** `Inter` (weights `400`, `500`, `600`)
- **Technical Labels / Code / Metrics:** `Geist Mono` (weight `500`)

### Type Scale

| Role | Font Family | Size | Weight | Line Height | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Plus Jakarta Sans | `56px` (`3.5rem`) | `700` | `64px` (`1.14`) | `-0.02em` | Hero H1 (Desktop `>= 768px`) |
| `display-lg-mobile` | Plus Jakarta Sans | `36px` (`2.25rem`) | `700` | `44px` (`1.22`) | `-0.02em` | Hero H1 (Mobile `< 768px`) |
| `headline-lg` | Plus Jakarta Sans | `40px` (`2.5rem`) | `600` | `48px` (`1.20`) | `-0.015em` | Section H2 (Desktop `>= 768px`) |
| `headline-lg-mobile` | Plus Jakarta Sans | `28px` (`1.75rem`) | `600` | `36px` (`1.29`) | `-0.015em` | Section H2 (Mobile `< 768px`) |
| `headline-md` | Plus Jakarta Sans | `28px` (`1.75rem`) | `600` | `36px` (`1.29`) | `-0.01em` | Subsection H3 / Feature group title |
| `headline-sm` | Plus Jakarta Sans | `20px` (`1.25rem`) | `600` | `28px` (`1.40`) | `-0.01em` | Card title / H4 |
| `body-lg` | Inter | `18px` (`1.125rem`) | `400` | `28px` (`1.56`) | `0` | Hero subtitle, lead paragraphs |
| `body-md` | Inter | `16px` (`1rem`) | `400` | `24px` (`1.50`) | `0` | Standard body copy |
| `body-sm` | Inter | `14px` (`0.875rem`) | `400` | `20px` (`1.43`) | `0` | Captions, metadata, card descriptions |
| `label-lg` | Inter | `14px` (`0.875rem`) | `500` | `20px` (`1.43`) | `0` | Buttons, nav links, form labels |
| `label-mono` | Geist Mono | `12px` (`0.75rem`) | `500` | `16px` (`1.33`) | `0.04em` | Eyebrow tags, telemetry, KPIs, step indices |

---

## 4. Layout, Grid & Spacing

Base rhythm: **8px (`0.5rem`)** grid (`spacingScale: 2`), maximum container width **`1320px`**.

### Spacing Tokens

| Token | Value | Pixels |
| :--- | :--- | :--- |
| `--spacing-xs` | `0.25rem` | `4px` |
| `--spacing-sm` | `0.5rem` | `8px` |
| `--spacing-md` | `1rem` | `16px` |
| `--spacing-lg` | `1.5rem` | `24px` |
| `--spacing-xl` | `2rem` | `32px` |
| `--spacing-gutter` | `1.5rem` | `24px` |
| `--spacing-margin` | `1.5rem` | `24px` |

### Responsive Breakpoints

| Breakpoint | Viewport | Columns | Gutter | Outer Margin | Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `< 768px` (ref `375px` / `780px@2x`) | 4 | `16px` (`1rem`) | `16px` | Single-column stack, `24px` vertical gaps |
| **Tablet** | `768px – 1023px` | 8 | `24px` (`1.5rem`) | `24px` | 3-up grids reflow to 2-up |
| **Desktop** | `>= 1024px` (ref `1440px` / `2560px@2x`) | 12 | `24px` (`1.5rem`) | `32px – 48px` | Max-width `1320px`, spans of 4/6/8/12 cols |

---

## 5. Border Radius (Shapes)

Restrained architectural curvature (`ROUND_FOUR` / `roundedness: 1`):

| Token | Value | Pixels | Usage |
| :--- | :--- | :--- | :--- |
| `--radius-sm` | `0.125rem` | `2px` | Micro indicators, tight badges |
| `--radius-default` | `0.25rem` | `4px` | Buttons, inputs, standard tags |
| `--radius-md` | `0.375rem` | `6px` | Dropdown items, compact panels |
| `--radius-lg` | `0.5rem` | `8px` | Feature cards, stat cards, callout boxes |
| `--radius-xl` | `0.75rem` | `12px` | Product interface previews, modals, hero frames |
| `--radius-full` | `9999px` | `9999px` | Pill badges, avatars, status dots |

---

## 6. Elevation & Depth

Hierarchy relies on **structural `1px` borders** and **tonal band alternation** rather than heavy shadows:
- **Light borders:** `1px solid #E2E8F0`
- **Dark-band borders:** `1px solid #1E293B`
- **Band alternation:** `#FFFFFF` ↔ `#F8FAFC` ↔ `#0F172A` / `#1E1B4B`
- **Ambient overlay shadow (dropdowns, modals, elevated UI previews only):** `0 10px 30px -10px rgba(15, 23, 42, 0.08)`

---

## 7. Component Specifications

### Buttons
- **Primary:** Background `#1E1B4B`, text `#FFFFFF`, radius `0.25rem`, padding `12px 20px`, `label-lg`. Hover: `#0F172A`.
- **Accent CTA:** Background `#F97316`, text `#FFFFFF`, radius `0.25rem`, padding `12px 20px`. Reserved strictly for primary conversion actions (e.g., "Book AI Consultation").
- **Secondary / Ghost:** Transparent background, `1px solid #E2E8F0`, text `#111827`, radius `0.25rem`. Hover: `#F8FAFC`.

### Chips & Technical Badges
- Font: `Geist Mono` `12px` (`label-mono`), radius `0.25rem` or `9999px`.
- **Informational:** Background `#EEF2FF`, text `#1E1B4B`.
- **Highlight / Status:** Background `#FFF7ED`, text `#F97316` (use `#9D4300` for small text needing >= 4.5:1 AA contrast).

### Input Fields & Form Controls
- **Input / Textarea:** `#FFFFFF` surface, `1px solid #E2E8F0`, radius `0.25rem`, padding `12px 16px`, text `#111827`. Focus: `1px solid #1E1B4B` + `#EEF2FF` outer ring.
- **Checkboxes / Radios:** `16px`–`20px`, `1.5px solid #CBD5E1`, checked fill `#1E1B4B` with `#FFFFFF` check/dot.

### Cards & Lists
- **Cards:** `#FFFFFF` surface, `1px solid #E2E8F0`, radius `0.5rem`, padding `24px` (`space-lg`). Interactive hover transitions border to `#1E1B4B`.
- **Structured Lists:** Vertical stacks separated by `1px solid #E2E8F0` hairlines, `16px` vertical padding, `Geist Mono` index (`01`, `02`, …) or `#F97316` indicator.

### Product Interface Previews
- Container radius `0.75rem`, `1px solid #E2E8F0` (light) or `#1E293B` (dark `#0F172A` bands), realistic UI chrome, `Geist Mono` telemetry labels, crisp data readouts.

---

## 8. Implied Motion & Interaction Guidelines

- Animate **only `transform` and `opacity`** (GPU-composited, zero layout shift).
- Respect `prefers-reduced-motion` on all `motion/react` wrappers (`FadeIn`, `Reveal`, `StaggerList`).
- Crisp, authoritative easing (e.g., `[0.16, 1, 0.3, 1]`, `300ms–500ms`) — no bouncy or playful springs.
- Keep hero LCP elements immediately visible without opacity-0 delay blocking paint.
