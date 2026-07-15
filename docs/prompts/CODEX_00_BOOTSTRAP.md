# Codex Prompt 00 — Bootstrap Repository

Run from `C:\Users\cenkk\Desktop\VibeCoding\PMPGenius`.

## Prompt

Read root `AGENTS.md`, `README.md`, `PROJECT_STATUS.md`, and:

- `docs/09_TECHNICAL_ARCHITECTURE.md`
- `docs/10_REPOSITORY_STRUCTURE.md`
- `docs/23_TESTING_STRATEGY.md`
- `docs/24_DEVOPS_RELEASE.md`
- `docs/25_WINDOWS_SETUP.md`
- `docs/34_DECISIONS_LOG.md`

Inspect the repository and report what exists. Propose a concise bootstrap plan before implementation.

Then initialize a pnpm-workspace monorepo with current stable:

- Expo React Native TypeScript app with Expo Router in `apps/mobile`;
- Next.js TypeScript App Router apps in `apps/admin` and `apps/web`;
- `packages/contracts`, `packages/content-schema`, `packages/design-tokens`, `packages/config`;
- Supabase CLI directory;
- strict TypeScript, ESLint, Prettier, `.gitignore`, `.env.example`, and root scripts.

Do not integrate Supabase, RevenueCat, OpenAI, analytics, or Sentry yet. Add only minimum shell dependencies. Preserve all docs and nested AGENTS files.

Create simple mobile/admin/web screens proving each app runs. Add CI with frozen lockfile, lint, typecheck, and initial tests/build checks. Run validation.

Report files, commands, results, exact Windows launch commands, prerequisites, and unresolved issues. Update `PROJECT_STATUS.md` only with verified progress.
