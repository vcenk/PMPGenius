# PMPGenius Project Documentation

This package defines the product, content, architecture, UX, security, delivery, and OpenAI Codex workflow for a mobile PMP® exam-preparation platform aligned to the July 2026 PMP certification exam.

## Local project location

```text
C:\Users\cenkk\Desktop\VibeCoding\PMPGenius
```

Unzip this package so that `AGENTS.md`, `README.md`, `docs`, `apps`, `content`, and `supabase` sit directly inside that folder.

## Important naming warning

`PMPGenius` is treated as a working project codename. PMI's published trademark guidance states that third parties should not place PMI marks, including PMP®, in product names or domain names. Before public launch, obtain legal advice and select a neutral public-facing brand. The owned `pmpgenius.com` domain may remain useful as a development domain, defensive registration, or redirect only after legal review.

## Product summary

The application is not a generic question bank. Its core differentiator is a **scenario-based decision coach** that:

- teaches users how to reason through PMP-style situations;
- supports the July 2026 exam's cases, graphics, matching, multiple-response, hotspot, and pull-down experiences;
- diagnoses recurring decision errors through **Mistake DNA**;
- provides artifact-interpretation practice;
- builds an explainable readiness assessment;
- uses an AI coach grounded in reviewed internal content;
- maintains exam-versioned content that can be updated without an app release.

## Recommended stack

- Mobile: Expo, React Native, TypeScript, Expo Router
- Admin and marketing web: Next.js, TypeScript
- Backend: Supabase Postgres, Auth, Storage, Edge Functions, Row Level Security
- Offline: Expo SQLite and SecureStore
- Payments: RevenueCat
- AI: OpenAI Responses API called only from protected server functions
- Analytics: PostHog
- Crash monitoring: Sentry
- CI/CD: GitHub Actions, EAS Build, EAS Submit, Vercel
- Monorepo: pnpm workspaces

## Reading order

1. `docs/00_START_HERE.md`
2. `docs/01_PRODUCT_VISION.md`
3. `docs/02_PRODUCT_REQUIREMENTS.md`
4. `docs/03_FEATURE_CATALOG.md`
5. `docs/05_PMP_2026_EXAM_BLUEPRINT.md`
6. `docs/09_TECHNICAL_ARCHITECTURE.md`
7. `docs/25_WINDOWS_SETUP.md`
8. `docs/26_CODEX_WORKFLOW.md`
9. `docs/prompts/CODEX_00_BOOTSTRAP.md`

## First implementation milestone

The first vertical slice should let a guest user launch the app, complete basic onboarding, answer five diagnostic questions, receive a study recommendation, open one lesson, answer one practice question, and see an explanation with locally saved progress.

Do not begin with AI chat, payments, or full mock exams. Establish content schema, navigation, persistence, testing, and design system first.

## Repository bootstrap

The pnpm workspace contains an Expo Router mobile shell, separate Next.js App Router admin and public-web shells, framework-neutral shared packages, and local Supabase CLI configuration. External services are intentionally not connected.

From PowerShell in the repository root:

```powershell
corepack pnpm install
corepack pnpm dev:mobile
corepack pnpm dev:web
corepack pnpm dev:admin
```

The public web app uses `http://localhost:3000`; the administration app uses `http://localhost:3001`; Expo uses its default Metro port. Run the verified quality suite with:

```powershell
corepack pnpm format:check
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm test:content
corepack pnpm build
```

Local Supabase database tests additionally require Docker Desktop or another compatible container runtime and a running local Supabase stack.

## Database foundation

The repository includes a versioned Supabase foundation migration, a small July 2026 taxonomy/demo seed, and pgTAP suites for schema integrity, RLS isolation, and publishing immutability. No hosted Supabase project is connected.

With Docker Desktop or another compatible container runtime running, validate the database from PowerShell:

```powershell
corepack pnpm db:start
corepack pnpm db:reset
corepack pnpm db:lint
corepack pnpm test:db
corepack pnpm db:types
```

`db:types` generates `packages/contracts/src/database.types.ts` from the verified local schema. Do not hand-author that generated file.
