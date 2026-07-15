# Explainable Readiness Score

## Purpose

Combine learning evidence, coverage, pacing, and simulation performance into a planning signal. It is not PMI scoring and does not guarantee an exam result.

## Display example

```text
Readiness: 74 — Building consistency
Evidence confidence: Moderate
Main limiter: Difficult Business Environment scenarios
Next evidence needed: 60-question timed simulation
```

## Proposed components

| Component | Weight |
|---|---:|
| Blueprint mastery | 30% |
| Unseen-question performance | 20% |
| Difficult scenario performance | 15% |
| Scenario/artifact performance | 10% |
| Timed pacing and completion | 10% |
| Recent consistency | 5% |
| Confidence calibration | 5% |
| Mistake recurrence | 5% |

Weights are assumptions to validate with beta data.

## Gates

- Maximum 55 before minimum diagnostic evidence
- Maximum 70 before a timed 60-question set
- Maximum 82 before one full simulation
- Maximum 90 before two recent full simulations with sufficient coverage
- Reduce confidence when major tasks lack evidence
- Never display guaranteed ready/pass

## Bands

```text
0–39   Foundation needed
40–59  Building coverage
60–74  Building consistency
75–84  Near exam-ready
85–100 Strong evidence
```

Avoid pass/fail labels.

## Domain floors

A high aggregate cannot hide a critically weak domain. Apply an evidence-adjusted limiter.

## Recency and confidence

Older evidence decays gradually. Show Low/Moderate/High confidence based on item count, quality, coverage, recency, unseen ratio, and mock completion.

## Integrity

Store snapshots with algorithm version, preserve raw inputs, recompute after changes, and explain major score changes to users.
