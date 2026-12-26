<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:silvanova-project-rules -->

## Silvanova Project Rules

### 1. Project Goal & Phase Roadmap

Silvanova is the personal portfolio application for **Silvana Ovarista** (Web Developer), built with Next.js App Router, React, TypeScript (`strict`), and Tailwind CSS.

Execution follows strict sequential phases:

1. **Phase 1 — Foundation**: Project scaffold, tooling, minimal `/` check, `AGENTS.md`, workspace skills, and core docs.
2. **Phase 2 — Design System**: Typography, color tokens, light/dark themes, core UI primitives, and layout foundations.
3. **Phase 3 — Professional Mode**: `/` editorial experience, `/projects`, and `/projects/[slug]`.
4. **Phase 4 — Creative Mode**: `/creative` constellation experience sharing project data, loading heavy assets lazily.
5. **Phase 5 — Integrations**: Contact, CV download, analytics/SEO, or external integrations as requested.
6. **Phase 6 — Database & Admin**: Supabase data migration behind `features/projects/queries.ts` and authenticated `/admin`.

Wait for an explicit user instruction before advancing to the next phase. Do not stall on routine steps already requested within the active phase. Always honor the user's latest instructions if they revise an earlier decision.

### 2. Start-of-Task & End-of-Task Protocol

- **Before editing**: Read `AGENTS.md`, `docs/progress.md`, relevant files in `docs/`, and inspect `git status` (when Git is initialized).
- **After editing**: Inspect the diff (`git status`, `git diff`, `git diff --check`), run relevant verification commands, and report any check that could not be executed. Never claim success without observed output.

### 3. Source Documentation

- Architecture & target folder map: `docs/architecture.md`
- Visual & interaction boundaries: `docs/design-brief.md`
- Agent skills, plugins, MCP & conflict rules: `docs/agent-tools.md`
- Current phase status, decisions & verification log: `docs/progress.md`
- Setup & scripts overview: `README.md`

### 4. Package Manager & Verification Commands

Use **`pnpm`** exclusively (`packageManager` is pinned in `package.json`). Do not mix npm/yarn lockfiles.

- Clean install: `pnpm install --frozen-lockfile`
- Lint: `pnpm lint` (`eslint . --max-warnings=0`)
- Typecheck: `pnpm typecheck` (`next typegen && tsc --noEmit`)
- Format check / write: `pnpm format:check` / `pnpm format`
- Full static verification (no auto-fix): `pnpm check`
- Production build: `pnpm build`
- Local dev server: `pnpm dev`

Never weaken ESLint, TypeScript, Prettier, or build checks to make verification appear green.

### 5. Component Boundaries, Naming & Import Rules

- `src/app/` handles routing, metadata, and page composition only. Keep route segments free of duplicate route owners (e.g. do not keep `src/app/page.tsx` alongside `src/app/(professional)/page.tsx`).
- Co-locate components, hooks, and helpers with their owning feature under `src/features/<feature>/`. Move to `src/components/ui`, `src/components/shared`, or `src/components/celestial` only when genuinely reused across features or modes.
- Avoid parallel duplicate trees (e.g. do not create both `components/projects` and `features/projects/components`).
- Shared components must never import from specific pages or features (`app/` or `features/`).
- Naming: kebab-case for folders and regular files (`project-preview.tsx`), PascalCase for React components (`ProjectPreview`), `useXxx` for hooks, and exact Next.js conventions for special route files. Prefer named exports except where Next.js or tooling requires a default export. Avoid unnecessary barrel files (`index.ts`) and circular imports.
- Default to **Server Components**. Place `'use client'` only at the smallest interactive leaf that needs it. Never turn root layout or entire pages into Client Components just for a toggle, theme, or pointer effect. Isolate browser APIs and clean up listeners, timers, observers, and animations.
- Flexible size guidance (not a build limit): target ~30–80 lines for page composition and ~50–150 lines for meaningful components. Review splitting by responsibility, state, testability, or reuse when a UI module approaches ~200 lines of logic/JSX; justify in review if kept together. Do not split artificially or compress lines.
- Avoid unjustified `any`, careless non-null assertions (`!`), blanket lint/type suppressions, duplicated content, speculative empty folders, premature generic repositories, or catch-all `utils.ts` files. Keep feature-specific CSS close to its feature.

### 6. Privacy, Content Integrity & Security Policy

- Never invent CV details, metrics, project outcomes, testimonials, dates, URLs, or fake screenshots. Distinguish concept art from authentic documentation.
- Do not mix long HTML strings into content data files, and never inject raw CMS HTML directly into the DOM.
- Keep secrets, credentials, and administrative logic strictly on the server, with explicit authorization checks on every sensitive operation. Never commit `.env*` secrets (only `.env.example` if needed) or fabricate placeholder credentials. Only public data may cross into Client Components.

### 7. Out-of-Scope Restrictions

- Do not modify legacy portfolio files outside this project root or unrelated user files.
- Do not modify global tool settings, duplicate these rules into `GEMINI.md`, or force-enable all skills globally.
- Do not run `git commit`, `git push`, `git reset`, remote edits, or destructive working tree cleanup unless explicitly requested.
- Do not install future-phase libraries (UI kits, animation engines, 3D, state managers, databases, icon packs, test runners) until a concrete task in that phase requires them.

### 8. Workspace Skills Map

Load a skill only when the task matches its trigger:

| Task Type                                                            | Skill                         | Path                                                  |
| -------------------------------------------------------------------- | ----------------------------- | ----------------------------------------------------- |
| Routes, scaffolding, dependencies, component boundaries, refactoring | `project-architecture`        | `.agents/skills/project-architecture/SKILL.md`        |
| Layout, design system, responsive, themes, accessibility, motion     | `ui-design`                   | `.agents/skills/ui-design/SKILL.md`                   |
| Profile, projects, slugs, experience, legacy migration, CMS/data     | `content-management`          | `.agents/skills/content-management/SKILL.md`          |
| Pre-handoff audit or requested review (read-only by default)         | `code-review`                 | `.agents/skills/code-review/SKILL.md`                 |
| UI critique, audit, visual polish, typography/layout refinement      | `impeccable`                  | `.agents/skills/impeccable/SKILL.md`                  |
| React/Next.js performance, Server/Client boundaries, bundle tuning   | `vercel-react-best-practices` | `.agents/skills/vercel-react-best-practices/SKILL.md` |

---

## AGENT SKILL ORCHESTRATION

### A. Skill Selection

- Identify the task domain before editing or auditing.
- Load only skills relevant to the active task; never activate all external skills indiscriminately.
- Read the selected skill's `SKILL.md` and required references before applying it.
- Never claim a skill or MCP server was executed unless it was actually available and verified in the current session.

### B. Responsibility

- **Custom workspace skills** (`project-architecture`, `ui-design`, `content-management`, `code-review`) are the primary internal authorities for Silvanova.
- **External skills and MCP tools** act strictly as domain specialists within defined boundaries:
  - **Architecture**: Primary `project-architecture` | Supporting `vercel-react-best-practices`.
  - **UI Implementation**: Primary `ui-design` | Supporting existing global `antislop` (when relevant and aligned with `docs/design-brief.md`).
  - **Design Review**: Primary `ui-design` | Supporting `impeccable` (`critique`, `audit`, `polish`, `bolder`, `adapt`, `optimize`, `harden`, `clarify`).
  - **Content Management**: Primary `content-management` | Supporting existing `antislop-copywriting` (when copy editing is relevant, preserving verified facts).
  - **Code Quality**: Primary `code-review` | Supporting `vercel-react-best-practices`.
  - **Browser Testing**: Primary `Playwright MCP` | Supporting `code-review`.
- Do not refactor architecture, alter folder conventions, or perform an unrequested redesign when an external skill suggests a different generic pattern.
- Deferred capabilities (including Impeccable's `animate` sub-command and deferred animation/taste/composition skills) remain paused until Phase 3 unless explicitly requested by the user.

### C. Design Preservation (`Ethereal Constellation` Identity Protection)

- Preserve `docs/design-brief.md`, approved design tokens, typography system, visual identity, and intentional decorative elements.
- **Approved Design Concept**: `Ethereal Constellation` — feminine, elegant, modern, artistic, creative, professional, expressive, and interactive.
- **Approved Visual Elements**: asymmetrical editorial layout, experimental typography, celestial decoration, constellation fragments, prismatic crystals, 2.5D layered composition, subtle aurora gradient, atmospheric lighting, shooting star trails, organic visual transitions, intentional whitespace, and responsive visual composition.
- **Explicitly Avoid**: generic SaaS landing pages, template-like dashboards, repetitive equal-sized cards, excessive circular composition, monotonous radial navigation, continuously spinning objects, excessive glassmorphism, unnecessary badges, fake statistics, excessive gradients, excessive animation, generic AI-generated copywriting, and decorative elements unrelated to constellation.
- Celestial decoration is an intentional personal branding requirement. External skills (including Anti-Slop and Impeccable) must **never** unilaterally strip approved celestial accents or gradients in favor of sterile minimalism. If a readability, contrast, performance, or accessibility issue arises, document an objective evaluation and propose adjustments that preserve the `Ethereal Constellation` identity.
- When applying Anti-Slop rules, treat `docs/design-brief.md` as the explicit brand direction (R-37) and document the identity/hierarchy purpose for approved celestial elements (R-01, R-07, R-13, R-19, R-31).

### D. Scope Management

- Never start a future phase without explicit user instruction.
- Do not edit unrelated files, add unrequested features, introduce unnecessary dependencies, or build premature abstractions.

### E. Code Quality

- Enforce TypeScript `strict`, prefer Server Components by default, and keep `'use client'` at minimal interactive leaves.
- Maintain separation of concerns, proportional component reuse, and feature-based architecture (`src/features/`).
- Avoid giant components, unnecessary abstraction, duplicate code, excessive `useEffect`, unjustified `any`, and unnecessary client-side rendering.

### F. Verification

- Run relevant static checks (`pnpm check`, `pnpm build`) after code or config changes.
- Use Playwright MCP browser testing for UI tasks across Mobile (`360x800`), Tablet (`768x1024`), and Desktop (`1440x900`), checking console/hydration errors, overflow, and rendering.
- Inspect `git status` and `git diff --check`, report actual outputs and blockers honestly, and never claim pass without observed evidence.

### G. External Skill Safety & Priority Constraints

- Never run external cleanup scripts, install entire skill bundles indiscriminately, execute uninspected third-party scripts/hooks, disable security checks, alter global user configs without permission, or store credentials in the repository.
- **Antigravity Priority Note**: Workspace rules in `AGENTS.md` guide agent orchestration within this repository, but writing rules here cannot technically disable an Always-On global plugin or modify user-level `~/.gemini/config/` settings. If an unavoidable conflict arises with a global plugin, stop, report the conflict and impact clearly, and ask the user for direction.

<!-- END:silvanova-project-rules -->
