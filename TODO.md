# PMPGenius Follow-up

This file tracks unfinished work only. Move an item to `DONE.md` after it has been completed and verified.

## Immediate blocker

- [ ] Restart Windows when convenient. WSL and Virtual Machine Platform were enabled successfully, but Windows reported that a restart is required. Do not restart automatically or without the user's approval.

## Complete database-foundation verification

After Windows restarts:

- [ ] Start Docker Desktop and wait until the Docker engine reports healthy.
- [ ] From `C:\Users\cenkk\Desktop\VibeCoding\PMPGenius`, run `corepack pnpm db:start`.
- [ ] Run `corepack pnpm db:reset` to apply all migrations and the seed from a clean local database.
- [ ] Fix any migration or seed errors introduced by the database-foundation work.
- [ ] Run `corepack pnpm db:lint` and fix actionable errors.
- [ ] Run `corepack pnpm test:db` and fix failures in the schema, RLS-isolation, and publishing-integrity pgTAP suites.
- [ ] Run `corepack pnpm db:types` to generate `packages/contracts/src/database.types.ts` from the verified local schema. Do not hand-author this generated file.
- [ ] Run `corepack pnpm format:check`.
- [ ] Run `corepack pnpm lint`.
- [ ] Run `corepack pnpm typecheck`.
- [ ] Run `corepack pnpm test`.
- [ ] Run `corepack pnpm test:content`.
- [ ] Run `corepack pnpm build`.
- [ ] Update `PROJECT_STATUS.md` only with commands that actually passed.
- [ ] Move the verified database-foundation items from this file to `DONE.md`.

## Guardrails

- [ ] Do not connect a hosted Supabase project or add real credentials during this verification.
- [ ] Do not begin feature development until the database reset, lint, tests, and generated types have passed.
- [ ] Do not publish or expand the demo content; it is intentionally marked `[DEMO — NOT FOR RELEASE]`.

## Later product decisions

- [ ] Complete trademark review and choose the public product brand/domain.
- [ ] Decide the legal entity and required policies.
- [ ] Decide subscription prices and launch countries.
- [ ] Appoint qualified content reviewers and finalize the approval workflow.
- [ ] Decide whether a formal training-hours program will exist; the current default is no.
