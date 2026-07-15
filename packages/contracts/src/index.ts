import { z } from 'zod';

export * from './foundation';

export const ExamVersionSchema = z.object({
  id: z.uuid(),
  code: z.string().trim().min(1),
  effectiveFrom: z.iso.date(),
});

export const PracticeSessionRequestSchema = z.object({
  examVersionId: z.uuid(),
  questionCount: z.int().min(1).max(180),
  mode: z.enum(['tutor', 'exam']),
});

export type ExamVersion = z.infer<typeof ExamVersionSchema>;
export type PracticeSessionRequest = z.infer<
  typeof PracticeSessionRequestSchema
>;
