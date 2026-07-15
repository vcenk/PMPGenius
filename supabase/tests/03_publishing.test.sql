begin;

create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;

select plan(10);

insert into auth.users (id, email)
values
  ('91000000-0000-4000-8000-000000000001', 'author@example.invalid'),
  ('91000000-0000-4000-8000-000000000002', 'reviewer@example.invalid');

insert into public.content_releases (
  id,
  exam_version_id,
  version,
  minimum_app_version
)
values (
  '50000000-0000-4000-8000-000000000001',
  '10000000-0000-4000-8000-000000000001',
  '2026.07.999',
  '0.0.0'
);

select throws_ok(
  $$
    insert into public.content_release_items (
      release_id,
      lesson_revision_id,
      position
    )
    values (
      '50000000-0000-4000-8000-000000000001',
      '30000000-0000-4000-8000-000000000101',
      1
    )
  $$,
  '23514',
  null,
  'draft lesson revisions cannot enter a release'
);

select lives_ok(
  $$
    update public.lesson_revisions
    set
      status = 'published',
      author_user_id = '91000000-0000-4000-8000-000000000001',
      reviewer_user_id = '91000000-0000-4000-8000-000000000002',
      content_hash = repeat('a', 64),
      published_at = now()
    where id = '30000000-0000-4000-8000-000000000101'
  $$,
  'a reviewed lesson revision can transition to published'
);

select throws_ok(
  $$
    update public.lesson_revisions
    set title = 'Mutation after publish'
    where id = '30000000-0000-4000-8000-000000000101'
  $$,
  '55000',
  null,
  'published lesson revisions are immutable'
);

select lives_ok(
  $$
    update public.question_revisions
    set
      status = 'published',
      author_user_id = '91000000-0000-4000-8000-000000000001',
      reviewer_user_id = '91000000-0000-4000-8000-000000000002',
      content_hash = repeat('b', 64),
      published_at = now()
    where id = '40000000-0000-4000-8000-000000000101'
  $$,
  'a reviewed question revision can transition to published'
);

select throws_ok(
  $$
    delete from public.question_revisions
    where id = '40000000-0000-4000-8000-000000000101'
  $$,
  '55000',
  null,
  'published question revisions are immutable'
);

select lives_ok(
  $$
    insert into public.content_release_items (
      release_id,
      lesson_revision_id,
      position
    )
    values (
      '50000000-0000-4000-8000-000000000001',
      '30000000-0000-4000-8000-000000000101',
      1
    )
  $$,
  'a published lesson revision can enter a release'
);

select lives_ok(
  $$
    insert into public.content_release_items (
      release_id,
      question_revision_id,
      position
    )
    values (
      '50000000-0000-4000-8000-000000000001',
      '40000000-0000-4000-8000-000000000101',
      2
    )
  $$,
  'a published question revision can enter a release'
);

select lives_ok(
  $$
    update public.content_releases
    set
      status = 'published',
      manifest_hash = repeat('c', 64),
      published_at = now()
    where id = '50000000-0000-4000-8000-000000000001'
  $$,
  'a non-empty validated release can be published'
);

select throws_ok(
  $$
    update public.content_releases
    set minimum_app_version = '9.9.9'
    where id = '50000000-0000-4000-8000-000000000001'
  $$,
  '55000',
  null,
  'published releases are immutable'
);

select throws_ok(
  $$
    delete from public.content_release_items
    where release_id = '50000000-0000-4000-8000-000000000001'
      and position = 1
  $$,
  '55000',
  null,
  'published release items are immutable'
);

select * from finish();
rollback;
