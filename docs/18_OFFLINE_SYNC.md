# Offline and Synchronization

## Offline after download

Lessons, cards, glossary subset, formula lab, selected practice, in-progress sessions, notes/bookmarks, and history summaries. AI, purchases, account changes, and fresh recommendations require connectivity.

## Local SQLite

Tables for content release/entities, operation queue, session state, card schedule, notes/bookmarks, sync cursor, assets, and errors.

## Queue record

```text
operation_id UUID
user_id
operation_type
payload
created_at
attempt_count
next_retry_at
status
last_error_code
```

Server idempotency key is `(user_id, operation_id)`.

## Sync order

Refresh session → push queued operations → resolve results → pull changes → reconcile analytics → check manifest → atomically update content → save cursor.

## Conflict rules

Attempts are append-only; duplicate IDs collapse. Notes use latest explicit edit with a conflict copy if both changed. Bookmarks are set membership. Preferences use field-level latest update. User plan edits beat stale generated sessions. Server recalculates derived analytics.

## Simulation recovery

Persist every answer and timer state, detect clock anomalies without destroying attempts, keep locked sections locked, and verify server section state after reconnect.

## Consistency

Active sessions pin release, question revisions, form, and scoring version. Updates never alter them.

## Cleanup

Show sizes, allow pack removal, preserve user data when clearing cache, retain current/previous release where possible, and verify asset integrity.
