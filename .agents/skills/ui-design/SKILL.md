---
name: ui-design
description: Use when designing or implementing Silvanova layouts, design system tokens, responsive behavior, light/dark themes, accessibility, or motion.
---

# Silvanova UI Design & Accessibility

## Triggers & Boundaries

- **Use when**: building design system tokens, typography, color palettes, light/dark theme switching, Professional Mode editorial layouts, Creative Mode visual scenes, responsive refinements, accessibility fixes, or animations.
- **Do not use for**: Phase 1 foundation setup (no final visual design in Phase 1), content schema/slug work (use `content-management`), or pure route/dependency refactors (use `project-architecture`).

## Required Inputs to Read First

1. [docs/design-brief.md](../../../docs/design-brief.md) — visual direction, palette boundaries, celestial accents, and forbidden patterns.
2. [docs/architecture.md](../../../docs/architecture.md) — where shared UI primitives (`src/components/ui/`), celestial accents (`src/components/celestial/`), and styles (`src/styles/`) live.
3. [docs/progress.md](../../../docs/progress.md) — active phase and whether themes/modes are already implemented.
4. [AGENTS.md](../../../AGENTS.md) — phase scope and Client Component boundary rules.

## Concrete Procedure

1. **Align with Silvanova visual direction**:
   - Keep **Professional Mode** (`/`) editorial, asymmetrical, clear, and content-first (serif + sans-serif hierarchy, ivory/plum light direction, midnight/lavender dark direction once tokens are defined in Phase 2).
   - Keep **Mode** (Professional vs. Creative) and **Theme** (light vs. dark) strictly independent.
   - Use celestial 2.5D accents only as intentional highlights (constellation fragments, prismatic crystals, subtle aurora, meteor trails). Avoid repeated radial rings, photos inside orbits, spinning logos, rigid boxy grids, sci-fi HUDs, fake counters, flowers, mascots, or scrapbook clutter.
2. **Enforce accessibility & reading flow**:
   - Preserve logical semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and heading hierarchy (`h1` -> `h2` -> `h3`).
   - Keep navigation visible with permanent text labels and normal page scrolling.
   - Verify keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`) with visible focus rings and logical DOM reading order on mobile and desktop.
   - Ensure sufficient color contrast for text, borders, focus indicators, and interactive states in every implemented theme.
   - Ensure comfortable touch targets on mobile and avoid hover-only critical information.
3. **Guard motion, decorations & media stability**:
   - Respect `prefers-reduced-motion: reduce`; reading and core navigation must never depend on animation completing.
   - Decorative layers must never cover interactive text/controls or intercept pointer events (`pointer-events-none`, `aria-hidden="true"`).
   - Reserve explicit media dimensions (`width`/`height` or aspect ratio) to prevent layout shift (CLS), and lazy-load Creative Mode assets only when `/creative` is visited.
4. **Inspect responsive viewports & themes (UI phases)**:
   - When a browser is available, inspect at **`360px`**, **`768px`**, and **`1440px`** widths for overflow (horizontal/vertical), wrapping, legibility, and console errors.
   - Test both **light** and **dark** themes once theme switching is implemented.
   - If a browser is unavailable, explicitly record visual/viewport checks as `not run`—never infer visual pass from code alone.

## Silvanova Example (Reference for Phase 2–3)

When implementing the asymmetrical Selected Work showcase on `/`:

- Present **Majadigi** as a layered desktop showcase, **NutriMate** as a portrait mobile showcase, and **IndoLegal AI** as a wide case-study block accented by a subtle constellation network.
- Place any constellation line SVG or prismatic shimmer behind content with `aria-hidden="true"` and `pointer-events-none` so links and buttons remain clickable and screen readers skip pure decoration.
- At `360px`, stack the editorial blocks in logical DOM order without horizontal scroll (`scrollWidth <= clientWidth`), keeping project title, role summary, and link immediately readable even with `prefers-reduced-motion: reduce`.

## Definition of Done

- Visual implementation matches `docs/design-brief.md` boundaries and avoids all forbidden patterns.
- Keyboard focus, reading order, contrast, touch targets, reduced motion, media sizing, and non-blocking decorations are verified.
- Responsive checks at `360px`, `768px`, and `1440px` (plus light/dark themes when implemented) are run or transparently logged as `not run`.
- `pnpm check` and `pnpm build` pass.

## Output Report Format

Report concisely in Indonesian (code identifiers in English):

- **UI Changes**: Components, tokens, or layouts updated.
- **Accessibility & Motion Checklist**: Status for keyboard, contrast, reduced motion, touch targets, decorations, and CLS/overflow.
- **Tested Matrix**: Exact viewports (`360px`, `768px`, `1440px`) and themes actually verified vs. `not run`.
- **Verification**: Commands run and actual results.
