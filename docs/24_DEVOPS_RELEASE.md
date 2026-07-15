# DevOps and Release

## Environments

Local, development, staging, and production with separate IDs and secrets.

## Git

Keep `main` releasable, use short feature branches and PRs, semantic tags, and narrow commits. Do not rewrite unrelated files.

## CI

Frozen pnpm install, lint, typecheck, unit tests, content validation, database tests, admin/web build, mobile export/type checks, secret scan, and dependency audit. Scheduled checks add E2E smoke, broken links, content integrity, and AI evaluation samples.

## Mobile

Development builds with EAS, staging distribution, production EAS Build, EAS Submit, explicit runtime-version strategy, and EAS Update only when policy/native compatibility allow it.

## Web

Vercel previews, staging domains, protected admin, and production deploy after CI/approval.

## Database

Review migration, test local/staging, back up, apply, verify RLS/health, deploy compatible code order, and document rollback or forward-fix.

## Observability

Sentry releases/source maps, Supabase logs, PostHog, RevenueCat dashboards/webhook alerts, and AI cost/latency/error dashboard.

## Incidents

- SEV-1: exposure, incorrect answer keys at scale, widespread paid lockout, unrecoverable loss
- SEV-2: major outage, simulation loss, high crash rate
- SEV-3: degraded feature or isolated content defect
- SEV-4: cosmetic/minor

Postmortems for SEV-1/2.
