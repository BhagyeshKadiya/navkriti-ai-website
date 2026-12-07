# Navkriti AI — Design System Reference (`/docs/design-system.md`)

> Mirrored and expanded from root [DESIGN.md](../DESIGN.md) and Stitch project `Navkriti AI Enterprise Website` (`projects/1835513638583515930`).

## 1. Tailwind v4 `@theme` Token Specification

```css
@theme inline {
  /* Fonts */
  --font-display: var(--font-plus-jakarta-sans), "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), "Geist Mono", ui-monospace, monospace;

  /* Core Brand & Editorial Colors */
  --color-brand-primary: #1e1b4b;
  --color-brand-primary-deep: #070235;
  --color-brand-secondary: #f97316;
  --color-brand-secondary-accessible: #9d4300;
  --color-brand-tertiary: #0f172a;
  --color-brand-tertiary-deep: #030a1d;
  --color-brand-neutral: #64748b;

  /* Surfaces */
  --color-surface: #f8f9ff;
  --color-surface-white: #ffffff;
  --color-surface-light: #f8fafc;
  --color-surface-container-low: #eff4ff;
  --color-surface-container: #e5eeff;
  --color-surface-container-high: #dce9ff;
  --color-surface-container-highest: #d3e4fe;
  --color-surface-tint-indigo: #eef2ff;
  --color-surface-tint-orange: #fff7ed;

  /* Text & Borders */
  --color-ink-primary: #111827;
  --color-ink-surface: #0b1c30;
  --color-ink-muted: #64748b;
  --color-border-subtle: #e2e8f0;
  --color-border-dark: #1e293b;
  --color-border-control: #cbd5e1;

  /* Semantic Status */
  --color-error: #ba1a1a;
  --color-error-container: #ffdad6;

  /* Radii */
  --radius-xs: 0.125rem;
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-full: 9999px;

  /* Ambient Overlay Shadow */
  --shadow-overlay: 0 10px 30px -10px rgba(15, 23, 42, 0.08);
}
```

## 2. Reusable Component Inventory

| Component | Location | Type | Notes |
| :--- | :--- | :--- | :--- |
| `Button` | `src/components/ui/button.tsx` | Server / Leaf | Variants: `primary` (`#1E1B4B`), `accent` (`#F97316`), `secondary` (bordered), `ghost`, `link` |
| `Badge` | `src/components/ui/badge.tsx` | Server | `Geist Mono` `12px`, variants: `indigo` (`#EEF2FF`/`#1E1B4B`), `orange` (`#FFF7ED`/`#9D4300`), `outline` |
| `Card` | `src/components/ui/card.tsx` | Server | `#FFFFFF`, `1px solid #E2E8F0`, `0.5rem` radius, `24px` padding, interactive border hover `#1E1B4B` |
| `Input` / `Textarea` | `src/components/ui/input.tsx`, `textarea.tsx` | Leaf | `0.25rem` radius, `12px 16px` padding, `#1E1B4B` focus border + `#EEF2FF` ring |
| `Accordion` | `src/components/ui/accordion.tsx` | Client leaf | FAQ sections (question-style headings for AEO/GEO) |
| `Tabs` | `src/components/ui/tabs.tsx` | Client leaf | Industry / capability switchers, case study filters |
| `Sheet` | `src/components/ui/sheet.tsx` | Client leaf | Mobile navigation drawer |
| `Dialog` | `src/components/ui/dialog.tsx` | Client leaf | Consultation modal / preview lightbox |
| `Navbar` | `src/components/shared/Navbar.tsx` | Server + Client leaf | Sticky top bar, mega-menu / dropdowns for Services, AI Solutions, Industries, AI Consulting; mobile Sheet leaf |
| `Footer` | `src/components/shared/Footer.tsx` | Server | Dark `#0F172A` multi-column sitemap footer, company info, legal links |
| `FadeIn` / `Reveal` / `StaggerList` | `src/components/motion/*` | Client leaves | `motion/react` wrappers animating `transform` & `opacity` only, respecting `useReducedMotion()` |
| `SectionHeader` | `src/components/shared/SectionHeader.tsx` | Server | `label-mono` eyebrow + `headline-lg` + `body-lg` subtitle |
| `ProductPreviewFrame` | `src/components/shared/ProductPreviewFrame.tsx` | Server | `0.75rem` radius framed UI mockup with `Geist Mono` telemetry bar |
| `ContactForm` | `src/components/shared/ContactForm.tsx` | Client leaf | React Hook Form + Zod + honeypot + Server Action |

## 3. Accessibility & Contrast Notes
- Saffron Orange `#F97316` with `#FFFFFF` text is used on bold/large CTA buttons; for small text badges or links on `#FFF7ED` or `#FFFFFF`, use `#9D4300` (`secondary`) to guarantee >= 4.5:1 WCAG AA contrast.
- All interactive elements require visible `2px` `#1E1B4B` focus rings (`focus-visible:ring-2`).
