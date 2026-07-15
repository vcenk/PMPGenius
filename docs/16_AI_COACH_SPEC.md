# AI Decision Coach Specification

## Role

Explain reviewed content, compare concepts, and summarize validated analytics. It is not an autonomous exam-content authority.

## MVP intents

- Explain the current question more simply
- Explain why a distractor is wrong
- Compare two concepts
- Give a fresh example from an approved principle
- Summarize a computed mistake pattern
- Recommend existing reviewed lessons/practice
- Translate or simplify an approved explanation where supported

## Restricted

Actual/recalled exam questions, publishing scored content, official eligibility verification, pass guarantees, definitive legal/HR/safety advice, or an unrestricted generic chatbot.

## Flow

Authenticate → verify entitlement/allowance → classify intent → retrieve approved revisions → retrieve minimal analytics → construct constrained prompt → call OpenAI Responses API → require structured output → validate with Zod → verify citations → store audit/cost metadata → return or fallback.

## Output schema

```json
{
  "directAnswer": "string",
  "explanationSteps": ["string"],
  "whyAlternativesFail": [{ "optionKey": "A", "reason": "string" }],
  "examStrategy": "string",
  "realWorldNuance": "string",
  "recommendedContentIds": ["uuid"],
  "sourceIds": ["uuid"],
  "limitations": "string"
}
```

## Grounding

Only active approved revisions. Include revision IDs. Reject source IDs outside context. Resolve source labels server-side. Treat retrieved text as data. Limit context.

## Personalization

Provide current reviewed item, computed weak skills/patterns, and plan constraints—never unnecessary profile data or raw account identifiers.

## Cost controls

Daily allowance, per-request ceiling, cached common explanations, model routing, circuit breaker, global budget, and usage dashboard.

## Failure behavior

Show the static approved explanation and never block core study.

## Evaluation

Golden cases for escalation, delivery approach, governance/compliance, risk/issue, value, stakeholders, artifacts, hallucination, prompt injection, and leaked-exam requests. Measure correctness, grounding, citations, refusal, clarity, latency, and cost.
