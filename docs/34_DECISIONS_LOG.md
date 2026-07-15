# Decisions Log

## DEC-001 — Mobile framework

**Accepted:** Expo + React Native + TypeScript. Windows-friendly, one codebase, EAS builds/submission. Consequence: no native iOS simulator on Windows.

## DEC-002 — Backend

**Accepted:** Supabase Postgres/Auth/Storage/Edge Functions with RLS. Consequence: RLS quality is security-critical.

## DEC-003 — Repository

**Accepted:** pnpm workspace without Turborepo initially. Revisit when build time becomes material.

## DEC-004 — Content

**Accepted:** Immutable revisions assembled into release manifests for audit, rollback, and stable mocks.

## DEC-005 — AI

**Accepted:** OpenAI calls only through protected server functions and grounded in approved content.

## DEC-006 — Billing

**Accepted:** RevenueCat for mobile subscription entitlement handling.

## DEC-007 — Public name

**Blocked:** PMPGenius remains a codename because PMI guidance restricts PMP in third-party product/domain names. Choose a legally reviewed neutral brand before launch.

## Template

```text
## DEC-XXX — Title
Status:
Date:
Decision:
Context:
Alternatives:
Reason:
Consequences:
Revisit when:
Owner:
```
