# Codex Workflow

## Principle

Give Codex stable instructions, a bounded task, and explicit validation. Never prompt it to build the entire product at once.

## Standard task format

```text
Read AGENTS.md and relevant docs.
Inspect the repository and report current state.
State assumptions and a concise plan.
Implement only the requested vertical slice.
Add/update tests.
Run lint, typecheck, and relevant tests.
Update docs when contracts or architecture change.
Summarize files, commands, results, and risks.
Do not add unrelated features.
```

## Good task size

Repository bootstrap, profile/onboarding, local question renderer, attempt queue plus sync endpoint, lesson editor, or RevenueCat sandbox integration.

## Planning required

Database migrations, auth, subscription, offline sync, AI, and full simulation require a reviewed plan before code.

## Verification

Require command output, tests, changed-file summary, known limitations, and screenshots/E2E evidence for UI where practical.

## AGENTS hierarchy

Root guidance applies broadly; nested files add specialized rules. Put detail in docs and explicitly tell Codex what to read.

## Documentation updates

Update `PROJECT_STATUS.md`, `34_DECISIONS_LOG.md`, schema/API docs, and roadmap/backlog when appropriate.

## Suggested sessions

Bootstrap → database → mobile shell/design → auth/onboarding → content read → practice → offline sync → admin → analytics/readiness → subscription → AI → release hardening.

## Human review

Check scope, contracts, secrets, RLS, offline behavior, states, tests, accessibility, dependencies, and docs.
