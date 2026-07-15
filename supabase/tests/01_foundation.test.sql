begin;

create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;

select plan(14);

select is(
  (
    select count(*)
    from pg_catalog.pg_class as c
    join pg_catalog.pg_namespace as n on n.oid = c.relnamespace
    where n.nspname = 'public'
      and c.relkind = 'r'
      and c.relname = any (
        array[
          'exam_versions',
          'domains',
          'tasks',
          'micro_skills',
          'reasoning_patterns',
          'profiles',
          'user_preferences',
          'sources',
          'lessons',
          'lesson_revisions',
          'lesson_sources',
          'lesson_mappings',
          'questions',
          'question_revisions',
          'question_options',
          'question_sources',
          'question_mappings',
          'content_releases',
          'content_release_items'
        ]::name[]
      )
  ),
  19::bigint,
  'all foundation tables exist'
);

select is(
  (
    select count(*)
    from pg_catalog.pg_class as c
    join pg_catalog.pg_namespace as n on n.oid = c.relnamespace
    where n.nspname = 'public'
      and c.relrowsecurity
      and c.relname = any (
        array[
          'exam_versions',
          'domains',
          'tasks',
          'micro_skills',
          'reasoning_patterns',
          'profiles',
          'user_preferences',
          'sources',
          'lessons',
          'lesson_revisions',
          'lesson_sources',
          'lesson_mappings',
          'questions',
          'question_revisions',
          'question_options',
          'question_sources',
          'question_mappings',
          'content_releases',
          'content_release_items'
        ]::name[]
      )
  ),
  19::bigint,
  'RLS is enabled on every foundation table'
);

select is(
  (
    select sum(weight_percent)
    from public.domains
    where exam_version_id = '10000000-0000-4000-8000-000000000001'
  ),
  100.00::numeric,
  'July 2026 domain weights sum to 100 percent'
);

select is(
  (
    select count(*)
    from public.tasks
    where exam_version_id = '10000000-0000-4000-8000-000000000001'
  ),
  26::bigint,
  'all July 2026 task headings are seeded'
);

select results_eq(
  $$
    select d.code, count(t.id)
    from public.domains as d
    left join public.tasks as t on t.domain_id = d.id
    where d.exam_version_id = '10000000-0000-4000-8000-000000000001'
    group by d.code
    order by d.code
  $$,
  $$
    values
      ('business_environment'::text, 8::bigint),
      ('people'::text, 8::bigint),
      ('process'::text, 10::bigint)
  $$,
  'task counts match the documented domains'
);

select is(
  (
    select status
    from public.lesson_revisions
    where id = '30000000-0000-4000-8000-000000000101'
  ),
  'draft'::text,
  'the demo lesson is not publishable'
);

select is(
  (
    select status
    from public.question_revisions
    where id = '40000000-0000-4000-8000-000000000101'
  ),
  'draft'::text,
  'the demo question is not publishable'
);

select is(
  (
    select count(*)
    from public.question_options
    where question_revision_id = '40000000-0000-4000-8000-000000000101'
  ),
  4::bigint,
  'the demo question has four options'
);

select is(
  (
    select count(*)
    from public.question_options
    where question_revision_id = '40000000-0000-4000-8000-000000000101'
      and char_length(trim(rationale)) > 0
  ),
  4::bigint,
  'every demo option has a rationale'
);

select ok(
  not exists (
    select 1
    from public.question_revisions as qr
    cross join lateral jsonb_array_elements_text(
      qr.correct_response -> 'optionKeys'
    ) as expected(option_key)
    where qr.id = '40000000-0000-4000-8000-000000000101'
      and not exists (
        select 1
        from public.question_options as qo
        where qo.question_revision_id = qr.id
          and qo.option_key = expected.option_key
      )
  ),
  'every correct option key references a real option'
);

select is(
  (
    select
      (select count(*) from public.lesson_sources)
      + (select count(*) from public.question_sources)
  ),
  2::bigint,
  'demo content has explicit provenance links'
);

select is(
  (
    select count(*)
    from pg_catalog.pg_constraint as c
    join pg_catalog.pg_attribute as a
      on a.attrelid = c.conrelid
      and a.attnum = any (c.conkey)
    where c.contype = 'f'
      and c.connamespace = 'public'::regnamespace
      and not exists (
        select 1
        from pg_catalog.pg_index as i
        where i.indrelid = c.conrelid
          and a.attnum = any (i.indkey)
      )
  ),
  0::bigint,
  'all foreign-key columns are indexed'
);

select is(
  (
    (select count(*)
      from public.lessons as l
      join public.lesson_revisions as lr
        on lr.id = l.current_revision_id and lr.lesson_id = l.id)
    +
    (select count(*)
      from public.questions as q
      join public.question_revisions as qr
        on qr.id = q.current_revision_id and qr.question_id = q.id)
  ),
  2::bigint,
  'stable records point to their own current revisions'
);

select is(
  (
    select count(*)
    from pg_catalog.pg_trigger
    where not tgisinternal
      and tgname in (
        'lesson_revisions_immutable_when_published',
        'question_revisions_immutable_when_published',
        'content_releases_immutable_when_published',
        'content_release_items_validate',
        'content_release_items_immutable_when_published'
      )
  ),
  5::bigint,
  'publishing and release integrity triggers exist'
);

select * from finish();
rollback;
