# Technical Architecture

## Goals

One maintainable TypeScript repository, strong separation of content/user/derived data, offline-first practice, secure AI/billing, versioned publishing, and no premature microservices.

## Monorepo

Use pnpm workspaces:

```text
apps/mobile            Expo app
apps/admin             Next.js admin
apps/web               Next.js marketing/support
packages/contracts     shared API/domain schemas
packages/content-schema
packages/design-tokens
packages/config
supabase                migrations/functions/tests
content                 samples/imports/validation
docs
```

Do not add Turborepo initially.

## Mobile

Expo, React Native, TypeScript, Expo Router, TanStack Query, Zustand, React Hook Form, Zod, Expo SQLite, SecureStore, Reanimated, Gesture Handler, FlashList, Sentry, PostHog, and RevenueCat.

## Web

Next.js App Router, TypeScript, Server Components by default, Tailwind for web, Zod, Supabase SSR helpers, and Vercel. Keep admin and marketing separate.

## Backend

Supabase Postgres, Auth, Storage, RLS, Edge Functions, and scheduled jobs. Business-critical logic belongs in SQL/functions, not the mobile client.

## AI boundary

```text
Client → authenticated Edge Function → retrieve approved content/user analytics
→ constrained OpenAI Responses API call → validate structured output
→ store usage/audit metadata → safe response
```

## Billing

```text
App Store / Google Play → RevenueCat → verified webhook
→ entitlement mirror in Supabase → client/server authorization
```

RevenueCat is purchase source of truth; database mirror supports server checks and support.

## Content delivery

Draft → review → approved immutable revision → release manifest → signed download → local validation → atomic activation → rollback pointer.

## Environments

Local, development, staging, production with separate secrets/resources where practical.

## Constraints

No direct OpenAI calls from client; no service-role key in client; no production content editing outside admin; no required network for submitting a practice answer; no AI dependency for core learning.
