begin;

-- July 2026 exam blueprint. The public ECO remains authoritative.
insert into public.exam_versions (
  id,
  code,
  name,
  effective_from,
  status
)
values (
  '10000000-0000-4000-8000-000000000001',
  'pmp-2026-07',
  'PMP July 2026',
  '2026-07-09',
  'active'
)
on conflict (id) do nothing;

insert into public.domains (
  id,
  exam_version_id,
  code,
  name,
  weight_percent,
  position
)
values
  (
    '10000000-0000-4000-8000-000000000101',
    '10000000-0000-4000-8000-000000000001',
    'people',
    'People',
    33,
    1
  ),
  (
    '10000000-0000-4000-8000-000000000102',
    '10000000-0000-4000-8000-000000000001',
    'process',
    'Process',
    41,
    2
  ),
  (
    '10000000-0000-4000-8000-000000000103',
    '10000000-0000-4000-8000-000000000001',
    'business_environment',
    'Business Environment',
    26,
    3
  )
on conflict (id) do nothing;

insert into public.tasks (
  id,
  exam_version_id,
  domain_id,
  code,
  name,
  position
)
values
  (
    '11000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000101',
    'people_01_develop_common_vision',
    'Develop a common vision',
    1
  ),
  (
    '11000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000101',
    'people_02_manage_conflicts',
    'Manage conflicts',
    2
  ),
  (
    '11000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000101',
    'people_03_lead_project_team',
    'Lead the project team',
    3
  ),
  (
    '11000000-0000-4000-8000-000000000004',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000101',
    'people_04_engage_stakeholders',
    'Engage stakeholders',
    4
  ),
  (
    '11000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000101',
    'people_05_align_stakeholder_expectations',
    'Align stakeholder expectations',
    5
  ),
  (
    '11000000-0000-4000-8000-000000000006',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000101',
    'people_06_manage_stakeholder_expectations',
    'Manage stakeholder expectations',
    6
  ),
  (
    '11000000-0000-4000-8000-000000000007',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000101',
    'people_07_ensure_knowledge_transfer',
    'Help ensure knowledge transfer',
    7
  ),
  (
    '11000000-0000-4000-8000-000000000008',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000101',
    'people_08_manage_communication',
    'Plan and manage communication',
    8
  ),
  (
    '12000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_01_integrated_plan_and_delivery',
    'Develop an integrated project management plan and plan delivery',
    1
  ),
  (
    '12000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_02_manage_scope',
    'Develop and manage project scope',
    2
  ),
  (
    '12000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_03_value_based_delivery',
    'Help ensure value-based delivery',
    3
  ),
  (
    '12000000-0000-4000-8000-000000000004',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_04_manage_resources',
    'Plan and manage resources',
    4
  ),
  (
    '12000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_05_manage_procurement',
    'Plan and manage procurement',
    5
  ),
  (
    '12000000-0000-4000-8000-000000000006',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_06_manage_finance',
    'Plan and manage finance',
    6
  ),
  (
    '12000000-0000-4000-8000-000000000007',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_07_optimize_quality',
    'Plan and optimize quality of products/deliverables',
    7
  ),
  (
    '12000000-0000-4000-8000-000000000008',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_08_manage_schedule',
    'Plan and manage schedule',
    8
  ),
  (
    '12000000-0000-4000-8000-000000000009',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_09_evaluate_project_status',
    'Evaluate project status',
    9
  ),
  (
    '12000000-0000-4000-8000-000000000010',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000102',
    'process_10_manage_project_closure',
    'Manage project closure',
    10
  ),
  (
    '13000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000103',
    'business_01_establish_governance',
    'Define and establish project governance',
    1
  ),
  (
    '13000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000103',
    'business_02_manage_compliance',
    'Plan and manage project compliance',
    2
  ),
  (
    '13000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000103',
    'business_03_manage_changes',
    'Manage and control changes',
    3
  ),
  (
    '13000000-0000-4000-8000-000000000004',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000103',
    'business_04_manage_impediments_and_issues',
    'Remove impediments and manage issues',
    4
  ),
  (
    '13000000-0000-4000-8000-000000000005',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000103',
    'business_05_manage_risk',
    'Plan and manage risk',
    5
  ),
  (
    '13000000-0000-4000-8000-000000000006',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000103',
    'business_06_continuous_improvement',
    'Continuous improvement',
    6
  ),
  (
    '13000000-0000-4000-8000-000000000007',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000103',
    'business_07_support_organizational_change',
    'Support organizational change',
    7
  ),
  (
    '13000000-0000-4000-8000-000000000008',
    '10000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000103',
    'business_08_evaluate_external_changes',
    'Evaluate external business environment changes',
    8
  )
on conflict (id) do nothing;

insert into public.micro_skills (
  id,
  exam_version_id,
  task_id,
  code,
  name,
  description,
  position
)
values (
  '14000000-0000-4000-8000-000000000001',
  '10000000-0000-4000-8000-000000000001',
  '13000000-0000-4000-8000-000000000004',
  'assess_issue_before_action',
  'Assess an issue before choosing an action',
  'Confirm impact, ownership, urgency, and constraints before acting or escalating.',
  1
)
on conflict (id) do nothing;

insert into public.reasoning_patterns (
  id,
  exam_version_id,
  code,
  name,
  description
)
values
  (
    '15000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    'acting_before_assessing',
    'Acting before assessing',
    'Choosing an intervention before confirming the situation, impact, and constraints.'
  ),
  (
    '15000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    'premature_escalation',
    'Premature escalation',
    'Escalating before using appropriate team, stakeholder, or governance channels.'
  ),
  (
    '15000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000001',
    'skipped_change_control',
    'Skipped change control',
    'Changing an approved baseline without evaluating and authorizing the change.'
  )
on conflict (id) do nothing;

-- Original bootstrap-only demo content. It is intentionally draft and cannot be released.
insert into public.sources (
  id,
  title,
  publisher,
  source_type,
  usage_notes,
  status
)
values (
  '20000000-0000-4000-8000-000000000001',
  'Internal original bootstrap demonstration',
  'PMPGenius development workspace',
  'internal_original',
  'Original schema fixture only. Not reviewed, approved, scored, or publishable.',
  'draft'
)
on conflict (id) do nothing;

insert into public.lessons (
  id,
  exam_version_id,
  slug
)
values (
  '30000000-0000-4000-8000-000000000001',
  '10000000-0000-4000-8000-000000000001',
  'demo-assess-before-action'
)
on conflict (id) do nothing;

insert into public.lesson_revisions (
  id,
  lesson_id,
  revision_number,
  title,
  body,
  objectives,
  estimated_minutes,
  difficulty,
  status,
  originality_attested
)
values (
  '30000000-0000-4000-8000-000000000101',
  '30000000-0000-4000-8000-000000000001',
  1,
  '[DEMO — NOT FOR RELEASE] Assess before acting',
  jsonb_build_object(
    'notice', 'Original bootstrap fixture. Human review is required before any release.',
    'summary', 'Confirm the issue, impact, ownership, and constraints before selecting an intervention.',
    'decisionRule', 'Assess and collaborate before acting or escalating unless an immediate safety or compliance threshold requires otherwise.'
  ),
  array['Identify what must be confirmed before acting on a reported issue.'],
  3,
  'easy',
  'draft',
  true
)
on conflict (id) do nothing;

update public.lessons
set current_revision_id = '30000000-0000-4000-8000-000000000101'
where id = '30000000-0000-4000-8000-000000000001';

insert into public.lesson_sources (
  lesson_revision_id,
  source_id,
  usage_note
)
values (
  '30000000-0000-4000-8000-000000000101',
  '20000000-0000-4000-8000-000000000001',
  'Tracks the original internal fixture provenance; it does not establish publication approval.'
)
on conflict do nothing;

insert into public.lesson_mappings (
  id,
  lesson_revision_id,
  micro_skill_id,
  reasoning_pattern_id,
  delivery_approach
)
values (
  '30000000-0000-4000-8000-000000000201',
  '30000000-0000-4000-8000-000000000101',
  '14000000-0000-4000-8000-000000000001',
  '15000000-0000-4000-8000-000000000001',
  'approach_agnostic'
)
on conflict (id) do nothing;

insert into public.questions (
  id,
  exam_version_id,
  slug
)
values (
  '40000000-0000-4000-8000-000000000001',
  '10000000-0000-4000-8000-000000000001',
  'demo-assess-dependency-first'
)
on conflict (id) do nothing;

insert into public.question_revisions (
  id,
  question_id,
  revision_number,
  question_type,
  stem,
  instructions,
  difficulty,
  cognitive_level,
  estimated_seconds,
  correct_response,
  decision_sequence,
  clues,
  traps,
  accessibility_text,
  status,
  originality_attested
)
values (
  '40000000-0000-4000-8000-000000000101',
  '40000000-0000-4000-8000-000000000001',
  1,
  'single_response',
  jsonb_build_object(
    'text', '[DEMO — NOT FOR RELEASE] A team reports that a newly discovered dependency may delay an upcoming milestone. The project manager has not yet confirmed the impact or ownership. What should the project manager do first?'
  ),
  'Choose the best first action.',
  'easy',
  'apply',
  75,
  jsonb_build_object('optionKeys', jsonb_build_array('b')),
  jsonb_build_array(
    'Clarify the dependency and its likely impact.',
    'Engage the team and responsible stakeholders.',
    'Select or escalate the response using confirmed evidence.'
  ),
  array['The impact and ownership have not been confirmed.', 'The qualifier is first.'],
  array['Escalating before assessment', 'Changing a baseline before evaluation'],
  'Text-only scenario with no visual artifact.',
  'draft',
  true
)
on conflict (id) do nothing;

update public.questions
set current_revision_id = '40000000-0000-4000-8000-000000000101'
where id = '40000000-0000-4000-8000-000000000001';

insert into public.question_options (
  id,
  question_revision_id,
  option_key,
  position,
  option_text,
  rationale
)
values
  (
    '41000000-0000-4000-8000-000000000001',
    '40000000-0000-4000-8000-000000000101',
    'a',
    1,
    'Escalate the possible delay to the sponsor immediately.',
    'Escalation may become appropriate, but it is premature before confirming impact, ownership, and available responses.'
  ),
  (
    '41000000-0000-4000-8000-000000000002',
    '40000000-0000-4000-8000-000000000101',
    'b',
    2,
    'Assess the dependency with the team and responsible stakeholders.',
    'This establishes the facts needed to choose, communicate, or escalate an appropriate response.'
  ),
  (
    '41000000-0000-4000-8000-000000000003',
    '40000000-0000-4000-8000-000000000101',
    'c',
    3,
    'Update the approved schedule baseline to reflect a delay.',
    'The impact has not been confirmed, and an approved baseline should not be changed without evaluation and authorization.'
  ),
  (
    '41000000-0000-4000-8000-000000000004',
    '40000000-0000-4000-8000-000000000101',
    'd',
    4,
    'Add contingency time to the milestone without further analysis.',
    'Adding time treats an assumed symptom and may not address the dependency, ownership, or actual impact.'
  )
on conflict (id) do nothing;

insert into public.question_sources (
  question_revision_id,
  source_id,
  usage_note
)
values (
  '40000000-0000-4000-8000-000000000101',
  '20000000-0000-4000-8000-000000000001',
  'Tracks the original internal fixture provenance; it does not establish publication approval.'
)
on conflict do nothing;

insert into public.question_mappings (
  id,
  question_revision_id,
  micro_skill_id,
  reasoning_pattern_id,
  delivery_approach
)
values (
  '40000000-0000-4000-8000-000000000201',
  '40000000-0000-4000-8000-000000000101',
  '14000000-0000-4000-8000-000000000001',
  '15000000-0000-4000-8000-000000000001',
  'approach_agnostic'
)
on conflict (id) do nothing;

commit;
