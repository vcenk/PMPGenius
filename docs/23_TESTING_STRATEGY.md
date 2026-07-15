# Testing Strategy

## Unit

Mastery, readiness, recommendations, spaced repetition, answer evaluation, timers, schemas, and utilities.

## Component

Answer states, question renderer, artifact viewer, lesson sections, paywall, error/offline states, and accessibility labels.

## Integration

Supabase repositories, SQLite, sync queue, auth changes, content activation, RevenueCat mapping, and AI output validation.

## End-to-end

Use Maestro for mobile: onboarding, guest diagnostic, sign-in, lesson/practice, offline answer then sync, sandbox purchase/restore, simulation interruption/recovery, and deletion. Use Playwright for admin/web.

## Database

Use pgTAP/SQL tests for RLS isolation, roles, idempotency, immutable revisions, release validation, and webhook replay.

## Content validation

Required mappings, valid correct responses, unique options, rationale for every option, valid sources, reviewer approval, asset alt text, no draft in release, target distribution, no broken references, stable hashes.

## AI

Golden prompts, grounding, invalid source rejection, leaked-exam refusal, prompt injection, schema failure, timeout/fallback, and cost ceiling.

## Device matrix

Representative low/mid/high Android, recent iPhone, small screen, tablet smoke test, large text, screen reader, light/dark, poor network, airplane mode.

## Performance

Startup, large bank queries, 180-item persistence, image zoom, large offline sync, release publishing, and AI latency.

## Release blockers

Critical/high security, data loss, purchase/restore failure, answer mismatch, broken RLS, timer corruption, inaccessible core flow, or unacceptable crash-free performance.
