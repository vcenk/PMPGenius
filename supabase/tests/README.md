# Database tests

The pgTAP suites cover foundation structure and seed integrity, RLS/privileges, and immutable publishing behavior.

Run against a started local Supabase database:

```powershell
corepack pnpm db:reset
corepack pnpm test:db
```
