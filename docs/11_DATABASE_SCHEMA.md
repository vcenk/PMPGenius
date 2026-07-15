# Database Schema

## Conventions

UUID keys, UTC timestamps, snake_case, immutable content revisions, RLS on exposed tables, auth user references, idempotency keys for client operations, and lookup tables where values evolve.

## Identity

### profiles

```text
user_id PK/FK auth.users
display_name
timezone
locale
exam_target_date
weekly_minutes
preferred_session_minutes
experience_profile jsonb
onboarding_completed_at
active_exam_version_id
created_at / updated_at
```

### user_preferences

Notifications, accessibility, privacy, and study days.

## Blueprint

- `exam_versions`
- `domains` with weights
- `tasks`
- `micro_skills`
- `reasoning_patterns`

## Provenance

`sources` stores title, publisher, type, URL, edition, publication date, license notes, usage notes, and status. Provenance is not permission to copy.

## Lessons

- `lessons`: stable identity and current revision pointer
- `lesson_revisions`: title, body, objectives, duration, difficulty, author, reviewer, status, content hash
- `lesson_mappings`
- `lesson_sources`

Published revisions are immutable.

## Questions

- `questions`
- `question_revisions`
- `question_options`
- `question_mappings`
- `question_sources`
- `question_assets`

A question revision contains type, structured stem, instructions, difficulty, cognitive level, estimated time, correct-answer structure, decision sequence, clues, traps, author/reviewer/status, and hash.

Correctness must not be sent to clients during active exam-mode sessions.

## Cases and artifacts

- `scenario_cases`
- `scenario_case_revisions`
- `scenario_case_questions`
- `artifacts`
- `artifact_revisions`

Questions pin a specific case/artifact revision.

## Flashcards

- `flashcards`
- `flashcard_revisions`
- `flashcard_mappings`
- `user_flashcard_state`

## Releases

- `content_releases`
- `content_release_items`

A release manifest references immutable approved revisions and includes a hash, exam version, publish status, and rollback relationship.

## Learning data

- `study_plans`
- `study_plan_sessions`
- `lesson_progress`
- `practice_sessions`
- `attempts`
- `attempt_answers`
- `user_question_state`
- `bookmarks`
- `user_notes`
- `user_mastery`
- `user_reasoning_pattern_stats`
- `readiness_snapshots`
- `simulation_attempts`
- `simulation_sections`

Attempt essentials: user, question revision, session, idempotency key, selected answer, correctness, confidence, response time, mode, release, timestamps.

## Billing and AI/support

- `entitlement_snapshots`
- `revenuecat_events`
- `ai_usage`
- `ai_conversations`
- `content_reports`
- `support_cases`
- `audit_logs`

## RLS summary

Users access only their own data. Published content is read-only according to entitlement. Drafts require admin roles. Reviewers should not approve their own content. Service-role operations remain server-side. Audit logs are append-only.

## Implemented foundation

The first database migration, `supabase/migrations/20260715021103_database_foundation.sql`, implements the minimum content-authoring foundation required before application features:

- exam versions, domains, tasks, micro-skills, and reasoning patterns;
- user profiles and preferences;
- provenance sources;
- stable lesson and question identities with immutable revisions;
- question options, taxonomy mappings, and source mappings;
- version-pinned content releases and release items.

All 19 foundation tables have Row Level Security enabled. Authenticated users can read and maintain only their own profile and preferences. Active blueprint taxonomy is client-readable. Authoring data, explanations, answer keys, draft content, and release manifests have no direct client grants; they must be exposed later through narrowly scoped, server-verified interfaces.

The migration rejects changes to published revisions and releases. A release cannot be published while empty or while any referenced revision is not already published. The seed is deliberately small: it establishes the July 2026 blueprint taxonomy and one original, clearly labeled, non-release demo lesson and question.

Local migration, policy, and pgTAP verification requires a running Docker-compatible container runtime:

```powershell
corepack pnpm db:start
corepack pnpm db:reset
corepack pnpm db:lint
corepack pnpm test:db
corepack pnpm db:types
```
