# Authentication, Security, and Privacy

## Priority threats

Exposed keys, cross-user access, admin compromise, scraping, entitlement spoofing, AI injection/abuse, duplicate offline operations, unsafe deep links, sensitive logs, and dependency compromise.

## Authentication

Supabase Auth with supported secure storage. Email, Google, Apple where required, password reset, linking rules, session expiry/revocation. Never store secrets in plain AsyncStorage.

## Authorization

RLS mandatory. Admin permissions verified server-side. Service role only in protected functions. Separate review/release duties where practical. Audit sensitive actions.

## Secrets

Use EAS, Vercel, Supabase, and GitHub secret stores. Never commit `.env`, Apple/Android credentials, RevenueCat secrets, service keys, or OpenAI keys.

## Mobile

HTTPS, SecureStore, deep-link allowlist, input validation, redacted crash breadcrumbs, signed manifests. Do not rely on screenshot blocking as protection.

## Privacy minimization

Collect only account, planning, learning, subscription, support, and properly disclosed analytics data. Avoid employer/project details and exact work history unless a future feature truly requires them.

## Data classes

Account data; learning data; commercial identifiers (cards stay with stores); device diagnostics; AI request/response metadata with a defined retention policy.

## User rights

Privacy notice, export, deletion, analytics controls where required, notification controls, AI disclosure, and contact path.

## Logging

Correlation IDs; redact tokens, unnecessary emails, answer keys, personal notes, and full prompts. Alert on auth attacks, scraping, admin changes, and AI-budget anomalies.

## Testing

RLS, dependency/secret scanning, static analysis, admin authorization, webhook replay, deep links, offline tampering, prompt injection, and external security review before scale.
