# Repository Structure

```text
PMPGenius/
├─ AGENTS.md
├─ README.md
├─ PROJECT_STATUS.md
├─ package.json
├─ pnpm-workspace.yaml
├─ tsconfig.base.json
├─ eslint.config.mjs
├─ .prettierrc
├─ .gitignore
├─ .env.example
├─ apps/
│  ├─ mobile/
│  │  ├─ AGENTS.md
│  │  ├─ app/
│  │  └─ src/{components,features,domain,data,offline,services,state,theme,hooks,test}/
│  ├─ admin/
│  └─ web/
├─ packages/{contracts,content-schema,design-tokens,config}/
├─ supabase/{migrations,functions,tests}/
├─ content/{samples,imports,validation}/
├─ docs/
└─ .github/workflows/
```

## Mobile feature module

```text
features/practice/
├─ components/
├─ hooks/
├─ screens/
├─ practice.service.ts
├─ practice.repository.ts
├─ practice.schemas.ts
├─ practice.types.ts
└─ __tests__/
```

React components must not contain scoring, mastery, or sync algorithms.

## Shared contracts

Share API request/response schemas, content entities, analytics events, entitlement names, and error codes. Do not share React components between mobile and web without demonstrated value.

## Generated files

Generated Supabase types may be committed when deterministic and checked in CI. Never commit build output, local databases, credentials, or `.env` files.
