# Learning and Adaptive Engine

## Principle

Start with transparent rules. Add advanced statistical models only after enough clean data exists.

## Skill dimensions

Track mastery by domain, task, micro-skill, delivery approach, question type, artifact type, difficulty, and Mistake DNA pattern.

## Attempt evidence

Evidence depends on correctness, difficulty, unseen status, response time, confidence, recency, exposure count, mode, hints, and item-quality status. Repeated recently seen items contribute less than unseen transfer items.

## Initial update model

Keep a 0–100 mastery score with evidence count and uncertainty.

```text
evidence = difficulty_weight × novelty_weight × mode_weight × quality_weight
signed_result = +1 correct / -1 incorrect
new_mastery = prior + learning_rate × evidence × error
```

Use time only as a mild adjustment. A confidently wrong answer adds stronger mistake-pattern evidence. An uncertain correct answer adds smaller mastery evidence. Preserve raw attempts so algorithms can be recomputed.

## Recommendation priority

```text
0.35 weakness
+ 0.25 blueprint gap
+ 0.15 forgetting risk
+ 0.10 exam-date urgency
+ 0.10 transfer need
+ 0.05 preference fit
```

Enforce coverage, avoid repeated exposure, mix review/new learning, schedule mocks early enough for remediation, respect session length, and account for offline availability.

## Session composition example

For 20 minutes: 3 minutes due cards, 6-minute lesson, 8-minute targeted practice, 3-minute mistake review.

## Spaced repetition

Use FSRS or an equivalent transparent algorithm for cards. Question-review scheduling is separate.

## Mistake remediation

Explain the pattern, teach a short decision rule, show contrasting scenarios, assign unseen transfer questions, and reduce the pattern only after successful transfer.

## Cold start

Use diagnostic plus blueprint distribution. Treat self-reported experience as a weak prior. Do not declare strong/weak areas from too few items.

## Future upgrades

Elo-style user/item estimates, Bayesian Knowledge Tracing, or Item Response Theory may be evaluated later against the rules-based baseline. Any upgrade must be backtested and explainable.
