# Content Model and Versioning

## Principle

Exam content changes more frequently than app code. It must be publishable, rollbackable, and auditable without an app-store release.

## Lifecycle

```text
draft → in_review → changes_requested → approved
→ scheduled → published → retired
```

Published revisions are immutable; corrections create new revisions.

## Required metadata

Stable ID, revision, exam version, domain/task/micro-skill mappings, approach, difficulty, cognitive level, author, reviewer, status, provenance, originality attestation, accessibility text, hash, effective date, and retirement reason.

## Release manifest example

```json
{
  "release": "2026.07.1",
  "examVersion": "pmp-2026-07",
  "lessons": ["revision_uuid"],
  "questions": ["revision_uuid"],
  "cases": ["revision_uuid"],
  "flashcards": ["revision_uuid"],
  "minimumAppVersion": "1.0.0"
}
```

## Mobile update

Check release, fetch delta, download checksummed assets, write temporary local tables, validate, atomically activate, retain previous release, and never mix revisions inside an in-progress simulation.

## New exam version

Create a new exam version, preserve old version through its exam window, review reusable content, create separate diagnostics/plans/mocks, select version by exam date, and retire old downloads after notice.

## Protection

Use entitlement checks, signed URLs, encrypted local packages where practical, rate limits, and monitoring. No client-delivered content can be made impossible to extract; do not damage legitimate offline use chasing perfect protection.
