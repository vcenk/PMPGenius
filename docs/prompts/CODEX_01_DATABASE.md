# Codex Prompt 01 — Database Foundation

Read root and `supabase/AGENTS.md`, plus blueprint, database, content-versioning, API, security, and testing docs. Inspect current migrations/contracts and propose the plan first.

Implement foundation tables only: exam versions, domains, tasks, micro-skills, reasoning patterns, profiles/preferences, sources, lessons/revisions, questions/revisions/options, basic mappings, releases/items.

Add constraints, indexes, timestamps, RLS, and tests. Seed the July 2026 version, domain weights, task headings, and a tiny clearly labeled original demo lesson/question set. Generate TypeScript types and shared Zod schemas.

Do not build attempts, billing, AI, or admin UI. Run reset/migrations/tests and report results.
