import { z } from 'zod';

export const ExamVersionStatusSchema = z.enum(['draft', 'active', 'retired']);

export const ExamVersionContractSchema = z.object({
  id: z.uuid(),
  code: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().trim().min(1),
  effectiveFrom: z.iso.date(),
  effectiveTo: z.iso.date().nullable(),
  status: ExamVersionStatusSchema,
});

export const DomainContractSchema = z.object({
  id: z.uuid(),
  examVersionId: z.uuid(),
  code: z.string().regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
  name: z.string().trim().min(1),
  weightPercent: z.number().positive().max(100),
  position: z.int().positive(),
});

export const TaskContractSchema = z.object({
  id: z.uuid(),
  examVersionId: z.uuid(),
  domainId: z.uuid(),
  code: z.string().regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
  name: z.string().trim().min(1),
  position: z.int().positive(),
});

export const MicroSkillContractSchema = z.object({
  id: z.uuid(),
  examVersionId: z.uuid(),
  taskId: z.uuid(),
  code: z.string().regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
  name: z.string().trim().min(1),
  description: z.string().trim().min(1).nullable(),
  position: z.int().positive(),
});

export const ReasoningPatternContractSchema = z.object({
  id: z.uuid(),
  examVersionId: z.uuid(),
  code: z.string().regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
  name: z.string().trim().min(1),
  description: z.string().trim().min(1),
});

export const ProfileInputSchema = z.object({
  displayName: z.string().trim().min(1).max(100).nullable(),
  timezone: z.string().trim().min(1),
  locale: z.string().trim().min(2).max(35),
  examTargetDate: z.iso.date().nullable(),
  weeklyMinutes: z.int().min(0).max(10080).nullable(),
  preferredSessionMinutes: z.int().min(5).max(240).nullable(),
  experienceProfile: z.record(z.string(), z.unknown()),
  activeExamVersionId: z.uuid().nullable(),
});

export const UserPreferencesInputSchema = z.object({
  notificationsEnabled: z.boolean(),
  studyDays: z.array(z.int().min(0).max(6)).max(7),
  accessibilityPreferences: z.record(z.string(), z.unknown()),
  privacyPreferences: z.record(z.string(), z.unknown()),
});

export type ExamVersionContract = z.infer<typeof ExamVersionContractSchema>;
export type DomainContract = z.infer<typeof DomainContractSchema>;
export type TaskContract = z.infer<typeof TaskContractSchema>;
export type MicroSkillContract = z.infer<typeof MicroSkillContractSchema>;
export type ReasoningPatternContract = z.infer<
  typeof ReasoningPatternContractSchema
>;
export type ProfileInput = z.infer<typeof ProfileInputSchema>;
export type UserPreferencesInput = z.infer<typeof UserPreferencesInputSchema>;
