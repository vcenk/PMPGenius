# Product Requirements Document

## Product

A cross-platform mobile app for candidates preparing for the July 2026 PMP exam. A web admin manages content, review, publishing, support, and item analytics. A public website supports acquisition, legal pages, support, and deep links.

## Primary users

- First-time candidate needing structure
- Experienced PM needing exam-mindset adjustment
- Retake candidate needing remediation
- Busy professional studying 15–30 minutes daily
- Non-native English speaker needing clearer wording support

## Outcomes

Users can identify today's best study action, see blueprint coverage, study concise modules, practice targeted and exam-like formats, interpret artifacts, understand all options, recognize mistake patterns, measure pacing/stamina, study offline, restore purchases, and ask a grounded coach.

## MVP

- Account and guest mode
- Onboarding and exam-date setup
- Baseline diagnostic
- Personalized weekly plan and Today screen
- Lesson reader, glossary, formula lab
- Spaced-repetition flashcards
- Practice filters and quick sessions
- Single- and multiple-response questions
- Cases and graphic questions
- Bookmarks, notes, confidence rating
- Explanations and distractor rationales
- Basic Mistake DNA
- Timed 60-question simulation
- One 180-question simulation before public launch
- Progress/readiness dashboard
- Offline downloads and sync
- Push reminders
- Subscription and restore purchases
- Admin content workflow
- Question reporting
- Limited grounded AI coach
- Analytics, crash monitoring, support

## Post-MVP

Enhanced matching, drag/drop, hotspot, pull-down, advanced adaptation, multilingual explanations, study groups, application organizer, and post-certification PDU tracking.

## Non-functional requirements

- Warm startup target under 2.5 seconds on representative midrange devices
- Local answer feedback under 150 ms
- No silent offline data loss
- Idempotent sync
- WCAG 2.2 AA target
- Encryption in transit and secure token storage
- RLS on user data
- Crash-free sessions above 99.5% in beta and 99.8% after stabilization
- Content rollback
- Provenance and reviewer status for all publishable content
- Server-side rate limits for AI and expensive operations

## Business rules

Free access includes a limited diagnostic, starter content, daily question, and basic progress. Premium unlocks full content, simulations, analytics, offline packs, and expanded AI. Expiration does not delete user history. Readiness is proprietary and not PMI scoring. No pass guarantee.

## Launch gates

Legal name review, privacy/terms, reviewed original content, no critical security findings, purchase/restore testing, offline testing, accessibility review, at least 25 beta users, item-quality review, and support/content-report workflows.
