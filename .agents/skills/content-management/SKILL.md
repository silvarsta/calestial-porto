---
name: content-management
description: Use when adding, editing, migrating, or modeling Silvanova profile data, projects, slugs, experience records, media assets, or future CMS/Supabase queries.
---

# Silvanova Content Management & Data Integrity

## Triggers & Boundaries

- **Use when**: updating `src/content/profile.ts`, authoring project or experience entries, defining TypeScript content models, generating or validating slugs, migrating verified facts from legacy portfolio files, organizing public media assets, or wiring `src/features/projects/queries.ts` to local data or Supabase.
- **Do not use for**: visual layout or CSS styling (use `ui-design`), general route/component refactors unrelated to data models (use `project-architecture`), or final read-only code audits (use `code-review`).

## Required Inputs to Read First

1. [src/content/profile.ts](../../../src/content/profile.ts) — existing typed profile source of truth.
2. [docs/architecture.md](../../../docs/architecture.md) — `src/content/`, `src/features/projects/model.ts`, `queries.ts`, and `public/` asset paths.
3. [docs/design-brief.md](../../../docs/design-brief.md) — factual framing and distinction between real documentation and concept visuals.
4. [docs/progress.md](../../../docs/progress.md) — active phase (remember: no database/CMS setup until Phase 6).
5. Verified source material provided by the user (or legacy files treated strictly as read-only reference when migrating in a later phase).

## Concrete Procedure

1. **Keep data typed and JSX-free**:
   - Store structured TypeScript records in `src/content/` with explicit interfaces/types and `readonly` fields where appropriate.
   - Never embed JSX or long HTML strings inside data files, and never render untrusted CMS HTML directly into the DOM.
2. **Validate factual accuracy & privacy**:
   - Verify every name, role, organization, date, link, and claim against user-provided or confirmed sources.
   - If a field is unknown or unverified (e.g., metrics, testimonials, live URLs, screenshots), omit optional fields or add an internal TODO note in `docs/progress.md`. Never fabricate outcomes, statistics, quotes, or credentials.
   - Exclude private personal data (phone numbers, home addresses, private emails, tokens, internal notes) from client-exposed content modules.
3. **Enforce relational integrity & unique slugs**:
   - Ensure every entity has a stable, unique `id` and every routable project has a unique kebab-case `slug`.
   - Link `project`, `skill`, and `experience` records by ID reference rather than duplicating descriptions across files.
   - Keep names, capitalization, and terminology consistent across profile, projects, and experience records.
4. **Verify assets & publication rights**:
   - Place verified assets under `public/images/projects/`, `public/images/profile/`, or `public/decorations/` only when the phase needs them.
   - Confirm each referenced asset path exists, has descriptive `alt` text, and is cleared for public portfolio display.
   - Explicitly label or track concept mockups separately from real product screenshots.
5. **Preserve the single query seam (Phase 3+)**:
   - Expose project reads for both Professional Mode and Creative Mode through `src/features/projects/queries.ts` so Phase 6 can switch from local data to Supabase without rewriting UI components.
6. **Verify**: Run `pnpm check` (and `pnpm build` when routes/slugs change).

## Silvanova Example (Reference for Phase 3+)

When adding the **Majadigi** project alongside **SEAL** experience:

- Define the SEAL experience once in `src/content/experience.ts` with a stable ID (for example, `id: "seal"`).
- Define Majadigi in `src/content/projects.ts` with `slug: "majadigi"`, `experienceId: "seal"`, and `skillIds: ["nextjs", "typescript", ...]` referencing canonical skill IDs.
- Resolve related experience and skills through typed selectors in `src/features/projects/queries.ts` instead of copying SEAL's role description into Majadigi's project record.
- If verified impact metrics for Majadigi are not yet provided by Silvana, leave `metrics` undefined rather than inventing percentages.

## Definition of Done

- All content modules are strictly typed, JSX-free, and free of raw HTML strings.
- All IDs, slugs, cross-references (`project <-> skill <-> experience`), and asset paths are unique and valid.
- Zero fabricated facts, zero private/secret data exposed to the client, and concept visuals clearly distinguished from authentic documentation.
- `pnpm check` passes.

## Output Report Format

Report concisely in Indonesian (code identifiers in English):

- **Content Updated**: Entities, slugs, and asset paths added or modified.
- **Integrity Checks**: ID/slug uniqueness, relational references, factual source status, and privacy check.
- **Missing/Optional Gaps**: Any unverified fields intentionally left blank for user confirmation.
- **Verification**: Commands run and actual results.
