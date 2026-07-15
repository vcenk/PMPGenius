# Risk Register

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---:|---:|---|
| R01 | PMP in name/domain conflicts with guidance | High | High | Codename only; legal review; neutral brand |
| R02 | Too little reviewed content | High | High | Parallel content work; reviewers; launch threshold |
| R03 | AI gives incorrect guidance | Medium | High | Grounding, schema, fallback, evaluations |
| R04 | Copied/recalled content enters bank | Medium | High | Provenance, policy, reviewer, reports |
| R05 | Readiness misleads | Medium | High | Explainability, gates, no pass claim |
| R06 | Offline sync loses/duplicates attempts | Medium | High | Idempotency, append-only, recovery tests |
| R07 | RLS exposes data | Medium | Critical | Automated tests, least privilege, review |
| R08 | Paid user locked out | Medium | High | RevenueCat, grace logic, restore, support |
| R09 | Content scraping | High | Medium | Signed URLs, limits, monitoring, legal controls |
| R10 | Scope expansion | High | High | MVP gates and staged prompts |
| R11 | Full mock poor on low-end devices | Medium | High | Local persistence, virtualization, device tests |
| R12 | Store rejection | Medium | High | Policy review, billing clarity, deletion/legal |
| R13 | Founder dependence | High | Medium | Docs, decisions, tests |
| R14 | Ambiguous questions harm trust | Medium | High | Review, reports, stats, hotfix |
| R15 | AI cost exceeds economics | Medium | Medium | Limits, caching, routing, budgets |
| R16 | Wrong exam version | Low | High | Date selection, warnings, pinned content |
| R17 | Excessive analytics data | Medium | High | Typed minimal events, privacy review |
| R18 | Content changes mid-mock | Low | High | Immutable pinned revisions |
| R19 | Windows limits iOS testing | High | Medium | Physical iPhone, EAS, external beta |
| R20 | False 35-hour implication | Low | High | Explicit product/marketing policy |
