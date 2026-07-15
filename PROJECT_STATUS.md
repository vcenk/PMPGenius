# Project Status

Follow-up checklists: `TODO.md` for unfinished work and `DONE.md` for completed, verified work.

## Current stage

**Stage 1.5 — Database foundation authored; runtime verification pending**

The initial monorepo and quality foundations were verified on Windows on 2026-07-14. The first database foundation was authored on 2026-07-15. No product feature or external-service integration has started.

## Verified bootstrap

- Git repository initialized with `main` as the initial branch
- pnpm 11.13.0 workspace and lockfile
- Expo SDK 57 mobile shell with Expo Router and strict TypeScript
- Next.js 16.2.10 App Router shells for public web and administration
- Shared contracts, content schemas, design tokens, and configuration packages
- Zod validation foundations for application contracts and versioned content, with three content-schema tests
- Supabase CLI 2.109.1 local configuration
- Versioned foundation migration covering 19 RLS-enabled tables for blueprint taxonomy, profiles, preferences, provenance, lesson/question revisions, and releases
- July 2026 taxonomy seed plus one original, clearly labeled, non-release demo lesson and question
- pgTAP suites for schema integrity, RLS isolation, release admission, and published-content immutability
- ESLint, Prettier, strict TypeScript, Vitest, environment example, and root commands
- GitHub Actions workflow with frozen install, formatting, lint, typecheck, tests, and builds

## Validation

- `corepack pnpm format:check` — passed
- `corepack pnpm lint` — passed
- `corepack pnpm typecheck` — passed
- `corepack pnpm test` — passed (3 tests)
- `corepack pnpm test:content` — passed (3 tests)
- `corepack pnpm build` — passed for mobile export, admin, and public web
- `expo install --check` — dependencies up to date
- Static database review — passed: 19 public tables and 19 RLS enablements; no direct client grants to authoring/answer-key tables; no real API keys found
- Docker Desktop — installed on 2026-07-15
- Windows Subsystem for Linux and Virtual Machine Platform — enabled successfully; Windows restart required before Docker can start
- `corepack pnpm db:start` — blocked pending the required Windows restart
- `corepack pnpm db:reset`, `corepack pnpm db:lint`, `corepack pnpm test:db`, and `corepack pnpm db:types` — not run because the local database could not start before the required restart

## Confirmed decisions

- Folder: `C:\Users\cenkk\Desktop\VibeCoding\PMPGenius`
- Working codename: PMPGenius
- Owned domain: `pmpgenius.com`
- Platforms: iOS and Android
- Development: Windows, VS Code, OpenAI Codex
- Mobile: Expo + React Native + TypeScript
- Backend: Supabase
- Payments: RevenueCat
- AI: OpenAI Responses API through server functions
- Exam target: July 2026 PMP release

## Blocking decisions before launch

- Public brand/domain after trademark review
- Legal entity and policies
- Subscription prices and launch countries
- Content reviewers and approval workflow
- Whether any formal training-hours program will exist; default is **no**

## Next task

Restart Windows, start Docker Desktop, then run the database reset, lint, pgTAP suites, and generated-type command. Fix any runtime findings before treating the database foundation as complete or beginning feature development.
