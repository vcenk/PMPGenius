import { z } from 'zod';

export const ContentRevisionStatusSchema = z.enum([
  'draft',
  'in_review',
  'changes_requested',
  'approved',
  'published',
]);

export const DifficultySchema = z.enum([
  'easy',
  'medium',
  'difficult',
  'expert',
]);

export const DeliveryApproachSchema = z.enum([
  'predictive',
  'adaptive',
  'hybrid',
  'approach_agnostic',
]);

export const ProvenanceSchema = z.object({
  sourceIds: z.array(z.uuid()).min(1),
  originalityAttested: z.literal(true),
});

export const SourceRecordSchema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1),
  publisher: z.string().trim().min(1),
  sourceType: z.enum([
    'official_reference',
    'licensed',
    'internal_original',
    'other',
  ]),
  url: z.url().nullable(),
  edition: z.string().trim().min(1).nullable(),
  publicationDate: z.iso.date().nullable(),
  licenseNotes: z.string().nullable(),
  usageNotes: z.string().trim().min(1),
  status: z.enum(['draft', 'verified', 'retired']),
});

export const LessonDraftSchema = z.object({
  examVersion: z.string().trim().min(1),
  title: z.string().trim().min(1),
  body: z.record(z.string(), z.unknown()),
  objectives: z.array(z.string().trim().min(1)).min(1),
  estimatedMinutes: z.int().min(1).max(240),
  difficulty: DifficultySchema,
  reviewStatus: ContentRevisionStatusSchema,
  provenance: ProvenanceSchema,
  microSkillIds: z.array(z.uuid()).min(1),
  reasoningPatternIds: z.array(z.uuid()),
  deliveryApproaches: z.array(DeliveryApproachSchema).min(1),
});

export const QuestionOptionSchema = z.object({
  id: z.string().trim().min(1),
  text: z.string().trim().min(1),
  rationale: z.string().trim().min(1),
});

export const QuestionDraftSchema = z
  .object({
    examVersion: z.string().trim().min(1),
    provenance: ProvenanceSchema,
    reviewStatus: ContentRevisionStatusSchema,
    questionType: z
      .enum(['single_response', 'multiple_response'])
      .default('single_response'),
    stem: z.string().trim().min(1),
    options: z.array(QuestionOptionSchema).min(2),
    correctOptionIds: z.array(z.string().trim().min(1)).min(1),
    difficulty: DifficultySchema.default('medium'),
    cognitiveLevel: z
      .enum(['understand', 'apply', 'analyze', 'evaluate'])
      .default('apply'),
    estimatedSeconds: z.int().min(15).max(600).default(75),
    decisionSequence: z.array(z.string().trim().min(1)).min(1),
    clues: z.array(z.string().trim().min(1)).default([]),
    traps: z.array(z.string().trim().min(1)).default([]),
    accessibilityText: z.string().trim().min(1).nullable().default(null),
    microSkillIds: z.array(z.uuid()).min(1),
    reasoningPatternIds: z.array(z.uuid()).default([]),
    deliveryApproaches: z
      .array(DeliveryApproachSchema)
      .min(1)
      .default(['approach_agnostic']),
  })
  .superRefine((question, context) => {
    const optionIds = new Set(question.options.map((option) => option.id));

    if (optionIds.size !== question.options.length) {
      context.addIssue({
        code: 'custom',
        message: 'Option IDs must be unique.',
        path: ['options'],
      });
    }

    for (const correctOptionId of question.correctOptionIds) {
      if (!optionIds.has(correctOptionId)) {
        context.addIssue({
          code: 'custom',
          message: 'Correct option IDs must reference an existing option.',
          path: ['correctOptionIds'],
        });
      }
    }

    if (
      question.questionType === 'single_response' &&
      question.correctOptionIds.length !== 1
    ) {
      context.addIssue({
        code: 'custom',
        message:
          'Single-response questions require exactly one correct option.',
        path: ['correctOptionIds'],
      });
    }
  });

export const ContentReleaseManifestSchema = z.object({
  release: z.string().regex(/^[0-9]{4}\.[0-9]{2}\.[0-9]+$/),
  examVersion: z.string().trim().min(1),
  lessons: z.array(z.uuid()),
  questions: z.array(z.uuid()),
  minimumAppVersion: z.string().regex(/^\d+\.\d+\.\d+$/),
  manifestHash: z.string().regex(/^[0-9a-f]{64}$/),
});

export type SourceRecord = z.infer<typeof SourceRecordSchema>;
export type LessonDraft = z.infer<typeof LessonDraftSchema>;
export type QuestionDraft = z.infer<typeof QuestionDraftSchema>;
export type ContentReleaseManifest = z.infer<
  typeof ContentReleaseManifestSchema
>;
