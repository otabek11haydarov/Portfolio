---
name: web-design
description: >-
  Design and build modern, responsive, accessible, production-grade web interfaces,
  landing pages, portfolios, dashboards, and UI components without needing a Figma link.
  Use whenever creating, styling, refactoring, or redesigning any frontend UI/UX in React,
  Next.js, Vue, Tailwind CSS, or HTML/CSS when no Figma design is provided.
---

# Modern & Responsive Web Design Skill

Use this workflow to build cohesive, intentional, responsive web interfaces without requiring a Figma reference.

---

## Step 1: Project & Design System Audit

Before writing markup or styles, inspect the workspace to align with its technical stack and visual identity:

1. **Check stack & styling setup**:
   - Inspect `package.json`, `tailwind.config.*` (or Tailwind v4 `@theme` declarations), global stylesheets (`index.css`, `globals.css`), font imports (`index.html`, `layout.tsx`), and installed icon libraries (`lucide-react`, Heroicons, etc.).
2. **Adopt existing tokens first**:
   - If the project already defines a palette, typography scale, or component style, reuse and extend those tokens rather than introducing conflicting styles.
3. **Establish a direction for new projects**:
   - Choose one intentional aesthetic direction that fits the product domain:
     - **Refined Minimal / Editorial**: High whitespace, crisp `1px` borders, expressive display typography, restrained accent color.
     - **Dark Precision Craft**: Deep layered charcoal/obsidian surfaces, luminous hairline borders, subtle radial depth, sharp contrast.
     - **Warm Modern Brand**: Warm off-whites or rich dark earth tones, organic accents, tactile cards, friendly geometric or humanist type.
     - **Clean SaaS Dashboard**: High-legibility neutral canvas, crisp data hierarchy, tabular numerals, calm semantic status colors.
   - Define semantic tokens first (`--bg`, `--surface`, `--surface-elevated`, `--text-primary`, `--text-muted`, `--accent`, `--border`, `--ring`).
   - If Mobbin tools/skills are available and a complex flow benefits from real-world reference patterns, consult Mobbin before finalizing the layout.

---

## Step 2: Layout & Responsive Architecture

Design mobile-first so every viewport feels intentional rather than squeezed or stretched.

### Container & Spacing Rhythm
- **Page container**: `w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (or `max-w-6xl` for focused content/portfolios).
- **Section rhythm**: `py-12 sm:py-16 lg:py-24` for vertical breathing room.
- **Base-4 / Base-8 spacing**: Use consistent `gap` utilities (`gap-2`, `gap-4`, `gap-6`, `gap-8`) inside `flex` and `grid` containers instead of inconsistent per-child margins.

### Breakpoint Transformation Guide
- **Mobile (`320px–639px`)**:
  - Single-column stacked layouts (`grid-cols-1`).
  - Compact sticky header with an accessible mobile menu drawer/sheet (closes on link click, backdrop click, and `Escape`).
  - Full-width or stacked primary/secondary CTA buttons with minimum `44x44px` tap targets.
  - Minimum `16px` (`text-base`) font size on inputs/selects to prevent mobile browser zoom.
  - Wrap dense tables or code blocks in `overflow-x-auto` containers.
- **Tablet (`640px–1023px`, `sm` / `md`)**:
  - Transition cards and feature lists to 2-column grids (`sm:grid-cols-2`).
  - Use balanced side padding (`px-6`) and side-by-side form pairs where appropriate.
- **Desktop (`1024px+`, `lg` / `xl` / `2xl`)**:
  - Expand to multi-column or Bento grids (`lg:grid-cols-3`, 12-column editorial splits, or collapsible sidebar + main workspace for apps/dashboards).
  - Constrain body prose to `max-w-prose` (`60–75ch`) for comfortable reading.

### Fluid Typography Scale
- **Hero / Display**: `text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]`
- **Section Heading (`h2`)**: `text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight`
- **Card / Subsection (`h3`)**: `text-lg sm:text-xl font-semibold leading-snug`
- **Body Copy**: `text-base leading-relaxed` (`1.5–1.7`)
- **Metrics / Prices / KPIs**: Apply `tabular-nums` (`font-variant-numeric: tabular-nums`) so numbers align cleanly.

---

## Step 3: Surface Hierarchy, Component Craft & Micro-Interactions

1. **3-Tier Surface Depth**:
   - Separate **Canvas background** -> **Card / Panel surface** -> **Elevated modal / popover / dropdown** using subtle lightness steps, `1px` hairline borders (`border-black/5` or `border-slate-200/80` in light mode; `border-white/10` in dark mode), and soft layered shadows.
2. **Complete Interactive States**:
   - Every button, link, tab, input, and interactive card must clearly style:
     - `hover` (subtle background/border shift or gentle lift)
     - `focus-visible` (high-contrast keyboard focus ring, e.g. `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2`)
     - `active` (`active:scale-[0.98]` tactile feedback)
     - `disabled` (reduced opacity + `cursor-not-allowed`)
   - Data views and forms must include **loading** (skeletons or spinners), **empty** (helpful message + next action), and **error** (clear inline validation or retry action) states.
3. **Motion Discipline**:
   - Animate only GPU-friendly properties (`transform`, `opacity`, `background-color`, `border-color`, `color`) at `150ms–250ms` with smooth easing (`cubic-bezier(0.16, 1, 0.3, 1)`). Avoid `transition-all` on large layout containers.
   - Respect `@media (prefers-reduced-motion: reduce)` / Tailwind `motion-reduce:transition-none`.
4. **Media & Assets**:
   - Lock image containers with explicit `aspect-*` ratios and `object-cover` to eliminate Cumulative Layout Shift (CLS).
   - Use crisp SVG icons (`lucide-react` or inline SVG) and never leave broken image URLs or `"Lorem ipsum"` placeholder text.

---

## Step 4: Quality & Responsiveness Verification

Before finishing any UI task:

1. **Run project checks** when available (`npm run typecheck`, `npm run lint`, `npm run build`).
2. **Audit the shipping checklist**:
   - [ ] Zero unintended horizontal overflow at `320px`, `375px`, `768px`, and `1280px+`.
   - [ ] Mobile navigation opens, closes cleanly, and does not trap or lose focus.
   - [ ] All touch targets on mobile/tablet are `>= 44x44px`.
   - [ ] Color contrast meets WCAG AA (`>= 4.5:1` body text, `>= 3:1` large text and UI borders/controls).
   - [ ] Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `footer`), valid heading hierarchy, and `aria-label` on icon-only buttons.
   - [ ] Realistic copy, valid assets, and zero console/TypeScript errors.
