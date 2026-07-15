# PMPGenius Completed Work

This file records completed and verified work. `PROJECT_STATUS.md` remains the authoritative project-stage summary.

## Repository inspection and bootstrap

- [x] Read the required repository, product, design, architecture, database, testing, DevOps, Windows, decision-log, and bootstrap instructions.
- [x] Inspected the repository and all applicable `AGENTS.md` files.
- [x] Initialized Git with `main` as the initial branch.
- [x] Created the pnpm workspace and lockfile using pnpm 11.13.0.
- [x] Bootstrapped the Expo SDK 57 mobile shell with Expo Router and strict TypeScript.
- [x] Bootstrapped separate Next.js 16.2.10 public-web and administration applications.
- [x] Created shared contracts, content-schema, design-token, and configuration packages.
- [x] Added ESLint, Prettier, strict TypeScript, Vitest, environment examples, root commands, and GitHub Actions foundations.
- [x] Installed dependencies and verified formatting, linting, TypeScript, tests, content tests, and builds.

## Database foundation authored

- [x] Read `docs/prompts/CODEX_01_DATABASE.md` and its governing blueprint, schema, versioning, API, security, testing, and definition-of-done documents.
- [x] Added `supabase/migrations/20260715021103_database_foundation.sql`.
- [x] Defined 19 foundation tables for exam taxonomy, profiles/preferences, provenance, lessons/revisions, questions/revisions/options, mappings, and releases/items.
- [x] Enabled Row Level Security on all 19 foundation tables.
- [x] Restricted profiles and preferences to their owning authenticated user.
- [x] Limited direct client reads to active blueprint taxonomy; authoring data, answer keys, drafts, and releases have no direct client grants.
- [x] Added constraints, timestamps, foreign keys, indexes, reviewer separation, publication metadata checks, and immutable-published-record triggers.
- [x] Added release validation that checks exam-version consistency, revision status, non-empty releases, and immutable published manifests.
- [x] Added a small seed containing the July 2026 exam version, 33/41/26 domain weights, all 26 task headings, and one original demo lesson/question set marked not for release.
- [x] Added pgTAP suites for schema integrity, RLS isolation, release admission, and publishing immutability.
- [x] Added shared Zod schemas and TypeScript contracts for the foundation and versioned content.
- [x] Added content-schema tests for valid content, missing rationales, and invalid correct-option references.
- [x] Added root database commands and a database CI job.
- [x] Updated `README.md`, `docs/11_DATABASE_SCHEMA.md`, and `PROJECT_STATUS.md` with the implemented architecture and verification state.

## Verified checks

- [x] `corepack pnpm format:check` passed.
- [x] `corepack pnpm lint` passed.
- [x] `corepack pnpm typecheck` passed.
- [x] `corepack pnpm test` passed: 3 tests.
- [x] `corepack pnpm test:content` passed: 3 tests.
- [x] `corepack pnpm build` passed for mobile export, administration, and public web.
- [x] Static database review confirmed 19 public foundation tables and 19 RLS enablements.
- [x] Static secret scan found no real API-key patterns.

## Local database prerequisites

- [x] Installed Docker Desktop 29.6.1.
- [x] Enabled Windows Subsystem for Linux and Virtual Machine Platform with no automatic restart.
- [x] Recorded that Windows returned success code `3010`, meaning a restart is required before Docker can start.

## Intentionally not completed

The local Supabase reset, database lint, pgTAP execution, and generated database types are not listed as done. They remain in `TODO.md` because Docker cannot start until Windows is restarted.
