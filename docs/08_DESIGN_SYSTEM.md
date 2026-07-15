# Design System

## Direction

Professional, calm, modern, and analytical. Avoid similarity to PMI branding, purple-heavy trade dress, exam-anxiety tactics, childish game visuals, or casino-style rewards. Keep tokens easy to rebrand.

## Suggested colors

```text
ink.950       #0B1220
ink.800       #1E293B
ink.600       #475569
surface.0     #FFFFFF
surface.50    #F7F9FC
surface.100   #EEF2F7
brand.700     #1D4ED8
brand.600     #2563EB
brand.100     #DBEAFE
accent.600    #0891B2
success.600   #16A34A
warning.600   #D97706
danger.600    #DC2626
```

Validate WCAG AA. Correctness must use icons/text as well as color.

## Typography

Use system fonts initially.

```text
display 32/38 semibold
h1      28/34 semibold
h2      22/28 semibold
h3      18/24 semibold
body    16/24 regular
small   14/20 regular
caption 12/16 medium
```

Support dynamic type.

## Spacing and radius

4-point spacing scale. Radius: 8, 12, 16, and 24. Prefer borders/surface contrast over heavy shadows.

## Core components

AppShell, ScreenHeader, BottomTabBar, Card, Button, IconButton, TextInput, Select, SegmentedControl, ProgressBar, Badge, Chip, EmptyState, Skeleton, ErrorState, Toast, Modal/BottomSheet, QuestionStem, AnswerOption, ConfidenceSelector, ExplanationPanel, ArtifactViewer, Timer, ReadinessCard, MasteryRow, and PaywallCard.

## Question states

Idle, selected, disabled, correct, incorrect selected, correct-not-selected for multi-response, focus, and screen-reader labels. Never reveal answer state in exam mode.

## Charts

Prefer simple accessible charts with tabular summaries. No decorative 3D charts. Readiness shows components, not only a gauge.

## Accessibility

44×44 targets, screen-reader labels, logical focus, dynamic type, high contrast, reduced motion, captions/transcripts for future video, and no time-limited reading outside explicit simulation.
