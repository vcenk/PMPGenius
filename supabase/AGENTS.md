# Supabase AGENTS.md

- Follow root `AGENTS.md`.
- Every schema change uses a migration.
- Every exposed table has RLS enabled and tested.
- User mutations require ownership checks.
- Admin roles are server-verified.
- Webhooks are authenticated and idempotent.
- Published revisions are immutable.
- Add indexes for foreign keys and measured query patterns.
- Avoid destructive migrations without recovery notes.
- Keep service-role secrets in protected environments only.
