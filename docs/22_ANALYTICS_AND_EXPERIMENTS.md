# Analytics and Experiments

## Principles

Measure learning and value, minimize personal data, define typed events before implementation, separate operational logs from analytics, and never experiment on scoring correctness or required billing disclosure.

## North-star metric

Weekly users completing the recommended loop: **learn → practice → review**.

Supporting outcomes: unseen difficult-question improvement, reduced repeated mistakes, simulation completion, free-to-paid conversion, and retention through exam date.

## Events

### Onboarding
`app_opened`, `guest_started`, `sign_up_completed`, `onboarding_completed`, `diagnostic_started`, `diagnostic_completed`, `plan_created`.

### Learning
`lesson_started`, `lesson_completed`, `flashcard_reviewed`, `glossary_opened`, `formula_lab_used`, `note_created`, `bookmark_created`.

### Practice
`practice_session_created`, `question_viewed`, `answer_submitted`, `explanation_viewed`, `question_reported`, `practice_session_completed`, `scenario_completed`, `artifact_interaction_completed`.

### Simulation
`simulation_started`, `section_submitted`, `break_started`, `simulation_resumed`, `simulation_abandoned`, `simulation_completed`.

### Commercial
`paywall_viewed`, `purchase_started`, `purchase_completed`, `purchase_failed`, `restore_completed`, `subscription_expired`.

### AI
`ai_request_started`, `ai_request_completed`, `ai_request_failed`, `ai_limit_reached`.

## Standard properties

App/platform/environment versions, exam version, content release, entitlement, mode, domain/task, type, difficulty, and anonymous experiment variant. Never send answer text, notes, tokens, or full prompts.

## Funnels

Install→diagnostic→plan; plan→first session; free value→paywall→purchase; simulation→completion→remediation; incorrect→explanation→transfer success.

## Safe experiments

Onboarding length, Today wording, free allowance, paywall timing, explanation layout, reminder timing, and session length. Each requires hypothesis, metric, guardrails, sample needs, and stop rules.

## Learning guardrails

Engagement gains must not reduce unseen accuracy, comprehension, content quality, simulation completion, accessibility, or trust.
