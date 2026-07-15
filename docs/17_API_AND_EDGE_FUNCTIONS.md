# API and Edge Functions

## Contract rules

JSON/HTTPS, shared Zod schemas, authentication unless public, consistent errors, idempotency keys, pagination, correlation IDs, and no stack traces.

## Error envelope

```json
{
  "error": {
    "code": "PRACTICE_SESSION_NOT_FOUND",
    "message": "The practice session could not be found.",
    "correlationId": "uuid",
    "retryable": false
  }
}
```

## Functions

- `bootstrap-user` — create missing profile/preferences and return active versions
- `get-home-plan` — today's recommendation, reviews, readiness summary
- `create-study-plan` — versioned plan
- `create-practice-session` — exposure-controlled item selection
- `submit-attempt-batch` — idempotent offline sync
- `complete-practice-session` — finalize metrics and recalculate
- `create-simulation-attempt` — pin form and revisions
- `submit-simulation-section` — lock/score/open break or next section
- `complete-simulation` — analysis/remediation
- `get-content-manifest` — signed release/delta
- `get-content-download-url` — entitlement-checked signed URL
- `compute-readiness` — internal versioned algorithm
- `ai-coach` — grounded coach
- `report-content` — issue report
- `revenuecat-webhook` — verified idempotent entitlement update
- `request-account-export`
- `request-account-deletion`

## Roles

User, reviewer, content author, release manager, support agent, and admin. Never trust a role from the client.

## Rate limits

Apply per user/IP/function, especially AI, content downloads, recovery, reports, diagnostics, and simulation creation.

## Versioning

Use explicit contract versions for breaking changes and maintain mobile backward compatibility through app-store lag.
