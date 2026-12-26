---
name: project-architecture
description: Use when adding or refactoring Silvanova routes, components, hooks, imports, dependencies, or Next.js Server/Client boundaries.
---

# Silvanova Project Architecture

## Triggers & Boundaries

- **Use when**: creating or moving routes under `src/app/`, designing feature folders under `src/features/`, adding or upgrading dependencies, setting Server vs. Client Component boundaries, extracting shared components, or refactoring module structure.
- **Do not use for**: visual styling/accessibility reviews (use `ui-design`), content truth/slug modeling (use `content-management`), or final read-only audits (use `code-review`).
- **Phase boundary**: Never scaffold speculative empty folders or implement future-phase features ahead of the active phase recorded in `docs/progress.md`.

## Required Inputs to Read First

1. [AGENTS.md](../../../AGENTS.md) — active rules, phase limits, and verification commands.
2. [docs/architecture.md](../../../docs/architecture.md) — current structure, target growth map, and dependency direction.
3. [docs/progress.md](../../../docs/progress.md) — active phase and prior architectural decisions.
4. `package.json`, `tsconfig.json`, and `next.config.ts` — installed versions and compiler/bundler constraints.
5. Relevant Next.js guides in `node_modules/next/dist/docs/` for the installed Next.js version before using unfamiliar App Router APIs.

## Concrete Procedure

1. **Determine ownership**: Decide whether code belongs in `src/app/` (routing, metadata, composition), `src/features/<feature>/` (feature-specific UI, model, queries, hooks), `src/components/` (`ui`, `shared`, or `celestial` only when used across 2+ features/modes), `src/content/` (typed local data), or `src/lib/` (cross-feature utilities/integrations).
2. **Prevent duplication & broken routes**:
   - Verify no two route files serve the same URL (for example, `src/app/page.tsx` must never coexist with `src/app/(professional)/page.tsx`).
   - Verify feature components are not duplicated across `src/components/<feature>/` and `src/features/<feature>/components/`.
3. **Verify import direction**:
   - Allowed flow: `app/` -> `features/` -> `components/` / `content/` / `lib/`.
   - Forbidden: `components/` importing from `app/` or `features/`; circular imports; unnecessary barrel `index.ts` re-export layers.
4. **Minimize Client Component boundaries**:
   - Keep pages, layouts, and data-reading wrappers as Server Components by default.
   - Add `'use client'` only to the smallest interactive leaf (e.g., filter bar, theme toggle, interactive constellation canvas).
   - Ensure browser API access (`window`, `document`, `matchMedia`) is guarded and every listener, timer, observer, or animation loop is cleaned up on unmount.
5. **Evaluate file size & modularity**:
   - Use ~30–80 lines (page composition) and ~50–150 lines (meaningful components) as flexible guides.
   - When a UI module approaches ~200 lines of logic/JSX, split along responsibility, state boundary, testability, or reuse—not arbitrarily.
6. **Gate new dependencies**:
   - Confirm platform APIs or existing dependencies cannot cleanly solve the requirement.
   - Check compatibility with installed Next.js, React, Tailwind CSS, and Node.js versions, and install via `pnpm`.
7. **Verify**: Run `pnpm check` and `pnpm build` after structural changes.

## Silvanova Example (Reference Pattern for Phase 3+, Not Implemented in Phase 1)

When building the Selected Work gallery on `/`:

- `src/app/(professional)/page.tsx` (Server Component) reads projects via `src/features/projects/queries.ts` and renders `<SelectedWork projects={projects} />`.
- `src/features/professional/selected-work/selected-work.tsx` (Server Component) composes the editorial section heading and layout grid.
- `src/features/projects/components/project-preview.tsx` (Server Component) renders each individual project card/preview with named export `ProjectPreview`.
- Only if interactive filtering or preview switching is needed, place `'use client'` on a small leaf such as `src/features/projects/components/project-filter.tsx` rather than marking `SelectedWork` or `page.tsx` as a Client Component.
- Later in Phase 6, swap the data source inside `src/features/projects/queries.ts` from `src/content/` to Supabase without changing `SelectedWork` or `ProjectPreview`.

## Definition of Done

- Every new or moved file lives in its single clear owner folder and follows kebab-case / PascalCase / named-export conventions.
- No duplicate routes, no upward imports from `components/` to `features/` or `app/`, and no unnecessary `'use client'` boundaries.
- No speculative dependencies or empty placeholder directories added.
- `pnpm check` and `pnpm build` pass without weakening rules.

## Output Report Format

Report concisely in Indonesian (code identifiers in English):

- **Scope & Ownership**: Files added/moved and why each belongs in its folder.
- **Boundaries**: Server vs. Client components and any dependency changes.
- **Verification**: Exact commands run and actual results (`passed` / `failed` / `not run`).
