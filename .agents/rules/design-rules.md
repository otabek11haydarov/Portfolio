---
trigger: always_on
description: Always enforce modern, responsive, accessible, production-grade UI/UX design across all web projects, even when no Figma link is provided.
---

# Modern & Responsive Web Design Rules

Follow these design standards automatically on every frontend, web app, landing page, portfolio, dashboard, or UI component task:

## 1. Automatic Design Workflow (With or Without Figma)
- **If a Figma link is provided**: Follow the `figma-design-to-code` workflow to match the design accurately.
- **If NO Figma link is provided**: Do NOT ask for one or fall back to plain/unstyled markup. Automatically load and follow the `web-design` skill to deliver a polished, modern, responsive UI on the first pass.

## 2. Design System & Token Consistency
- **Existing projects**: Inspect `tailwind.config.*`, global CSS (`index.css`, `globals.css`), fonts, and existing components first. Reuse and extend established brand tokens (colors, typography, border radius, shadows) rather than introducing clashing styles.
- **New projects**: Define semantic design tokens (CSS custom properties or Tailwind theme tokens for `background`, `surface`, `text-primary`, `text-muted`, `accent`, `border`, `ring`) before writing page markup.

## 3. Visual Craft & Anti-Generic Standards
- Avoid generic "AI boilerplate" aesthetics: raw default colors, cramped containers, inconsistent card radii, harsh drop shadows, decorative emoji spam, or `"Lorem ipsum"` / `"TODO"` placeholders.
- Establish clear visual hierarchy through deliberate font pairings, tight heading tracking, generous whitespace, Base-4/Base-8 spacing rhythm (`gap-*` over ad-hoc margins), hairline borders (`1px` subtle borders), and layered surface elevation.
- Write realistic, domain-appropriate copy in the project's active language(s).

## 4. Mandatory Mobile-First Responsiveness
- Build mobile-first and verify layout integrity across all breakpoints:
  - **Mobile (`320px–639px`)**: Single-column flow, accessible collapsible/drawer navigation, stacked or full-width primary CTAs, minimum `16px` form input text (prevents mobile browser zoom), and `overflow-x-auto` wrappers around wide tables/code blocks.
  - **Tablet (`640px–1023px`, `sm`/`md`)**: 2-column grids, balanced container padding (`px-6`).
  - **Desktop (`1024px+`, `lg`/`xl`/`2xl`)**: Constrained max-width containers (`max-w-6xl` or `max-w-7xl mx-auto px-8`), multi-column/Bento layouts, and readable line lengths (`60–75ch` for prose).
- Guarantee **zero unintended horizontal scroll** (`overflow-x` leaks) on any viewport from `320px` upward.
- Ensure touch targets on mobile/tablet are at least `44x44px`.

## 5. Interactive States, Accessibility & Performance
- Implement complete states for interactive elements: `default`, `hover`, `focus-visible` (clear keyboard focus ring), `active`, `disabled`, and `loading` / `empty` / `error` states for data views and forms.
- Use semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), logical heading order (`h1` -> `h2` -> `h3`), WCAG AA contrast (`>= 4.5:1` normal text, `>= 3:1` large text/UI controls), and `aria-label` on icon-only controls.
- Use smooth, GPU-friendly transitions (`transform`, `opacity`, `color`, `background-color`, `border-color` over `150ms–250ms`) and respect `prefers-reduced-motion: reduce`.
- Prevent layout shifts (CLS) with explicit aspect ratios/dimensions on media and clean vector icons (e.g., `lucide-react` or inline SVGs).
