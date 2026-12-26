---
name: code-review
description: Use before completing any Silvanova task or when the user asks for an audit or code review of scope, quality, accessibility, build health, and security.
---

# Silvanova Code Review & Pre-Handoff Audit

## Triggers & Boundaries

- **Use when**: performing a pre-handoff verification at the end of a task/phase, or whenever the user requests a review or audit of current changes.
- **Mode**: **Read-only by default** during standalone reviews. Do not edit source code, silence rules, or revert user changes just to force checks to pass. Report findings first and wait for instruction unless fixing bugs within the active task scope was already requested.

## Required Inputs to Read First

1. [AGENTS.md](../../../AGENTS.md) — phase boundaries, architectural rules, and forbidden actions.
2. [docs/progress.md](../../../docs/progress.md) — active phase and expected deliverables.
3. [docs/architecture.md](../../../docs/architecture.md) and [docs/design-brief.md](../../../docs/design-brief.md) — structural and UI constraints.
4. Working tree diff (`git status`, `git diff`, `git diff --check`, and untracked files list).

## Concrete Procedure

1. **Audit scope & repository hygiene**:
   - Compare changed and untracked files against the active phase scope.
   - Verify legacy portfolio files and out-of-scope user files were not modified.
   - Verify `.gitignore` excludes build output, caches, logs, `.vercel`, and `.env*` (allowing `.env.example`), while keeping `AGENTS.md`, `.agents/skills`, `docs`, and `pnpm-lock.yaml` trackable.
   - Check for duplicate lockfiles, speculative empty directories, or unrequested future-phase dependencies in `package.json`.
2. **Audit routes, boundaries & code quality**:
   - Check for duplicate route ownership (e.g., `src/app/page.tsx` vs `src/app/(professional)/page.tsx`).
   - Check Server vs. Client boundaries (`'use client'` minimized), import directions, naming conventions, and absence of unjustified `any`, non-null assertions, or rule suppressions.
3. **Audit accessibility & UI safety (when UI files changed)**:
   - Check semantic HTML, `lang` attribute alignment with page language, heading hierarchy, keyboard focusability, reduced-motion safety, and non-blocking decorations.
4. **Audit security & privacy**:
   - Confirm zero secrets, tokens, private personal data, or placeholder credentials were introduced.
   - Confirm no raw CMS/user HTML injection (`dangerouslySetInnerHTML`) and no server-only secrets/admin logic leaked to Client Components.
5. **Verify commands & runtime evidence**:
   - Inspect or run relevant checks: `pnpm check` (`lint`, `typecheck`, `format:check`), `pnpm build`, `git diff --check`, and runtime route verification (`pnpm dev` HTTP 200 + HTML/console check when applicable).
   - Classify every check accurately as `passed`, `failed`, `blocked`, `not run`, or `not applicable`.

## Silvanova Example (Phase 1 Pre-Handoff Audit)

When auditing Phase 1 completion:

- Confirm `src/app/(professional)/page.tsx` is the sole owner of `/` and `src/app/page.tsx` is absent.
- Confirm `src/content/profile.ts` exports only typed `name` and `role` with no fabricated URLs, stats, or CV claims.
- Confirm `package.json` contains only Phase 1 dependencies (no UI kit, animation library, 3D, CMS, or database packages) and only `pnpm-lock.yaml` exists.
- Confirm all four `.agents/skills/*/SKILL.md` files have valid frontmatter matching folder names and valid relative links to `docs/`.
- Report any unverified behavior (for example, automatic skill discovery in the current live session) honestly as `not run` or `not verified` rather than claiming it passed.

## Definition of Done

- All changed, added, and untracked files have been inspected.
- Every finding is prioritized by severity (`Critical` -> `High` -> `Medium` -> `Low`) with exact file path and line range when known.
- Every verification command and manual check has an explicit status (`passed`, `failed`, `blocked`, `not run`, or `not applicable`).
- User changes remain intact during read-only review.

## Output Report Format

Report concisely in Indonesian (code identifiers in English):

1. **Ringkasan Review**: Overall readiness against active phase scope.
2. **Temuan (Diurutkan Berdasarkan Dampak)**: Severity, file path + line, issue, and concrete fix recommendation (or "Tidak ada temuan kritis" if clean).
3. **Status Pemeriksaan**: Table listing each check/command with status (`passed` | `failed` | `blocked` | `not run` | `not applicable`) and brief evidence.
4. **Catatan Risiko / Tindak Lanjut**: Items requiring user decision or verification in the next session.
