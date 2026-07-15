import { describe, expect, it } from 'vitest';

import { QuestionDraftSchema } from './index';

describe('QuestionDraftSchema', () => {
  it('accepts a complete original draft question', () => {
    const result = QuestionDraftSchema.safeParse({
      examVersion: 'pmp-2026-07',
      provenance: {
        sourceIds: ['b20f7057-2094-47c0-9702-e8f0fbe400b8'],
        originalityAttested: true,
      },
      reviewStatus: 'draft',
      stem: 'Original placeholder stem used only to validate the schema.',
      options: [
        { id: 'a', text: 'Option A', rationale: 'A rationale.' },
        { id: 'b', text: 'Option B', rationale: 'Another rationale.' },
      ],
      correctOptionIds: ['a'],
      decisionSequence: ['Assess the situation.'],
      microSkillIds: ['2d52200d-4632-4d28-95dd-77f32eaa8be1'],
    });

    expect(result.success).toBe(true);
  });

  it('rejects an option without a rationale', () => {
    const result = QuestionDraftSchema.safeParse({
      examVersion: '2026-07',
      provenance: {
        sourceIds: ['b20f7057-2094-47c0-9702-e8f0fbe400b8'],
        originalityAttested: true,
      },
      reviewStatus: 'draft',
      stem: 'Original placeholder stem used only to validate the schema.',
      options: [
        { id: 'a', text: 'Option A', rationale: 'A rationale.' },
        { id: 'b', text: 'Option B' },
      ],
      correctOptionIds: ['a'],
    });

    expect(result.success).toBe(false);
  });

  it('rejects a correct option identifier that is not present', () => {
    const result = QuestionDraftSchema.safeParse({
      examVersion: 'pmp-2026-07',
      provenance: {
        sourceIds: ['b20f7057-2094-47c0-9702-e8f0fbe400b8'],
        originalityAttested: true,
      },
      reviewStatus: 'draft',
      stem: 'Original placeholder stem used only to validate the schema.',
      options: [
        { id: 'a', text: 'Option A', rationale: 'A rationale.' },
        { id: 'b', text: 'Option B', rationale: 'Another rationale.' },
      ],
      correctOptionIds: ['c'],
      decisionSequence: ['Assess the situation.'],
      microSkillIds: ['2d52200d-4632-4d28-95dd-77f32eaa8be1'],
    });

    expect(result.success).toBe(false);
  });
});
