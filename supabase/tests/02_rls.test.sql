begin;

create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;

select plan(9);

select ok(
  has_table_privilege('anon', 'public.domains', 'select'),
  'anonymous clients have explicit blueprint read privilege'
);

select ok(
  not has_table_privilege('anon', 'public.profiles', 'select'),
  'anonymous clients cannot read profiles'
);

select ok(
  has_table_privilege('authenticated', 'public.profiles', 'select'),
  'authenticated clients have profile read privilege subject to RLS'
);

select ok(
  not has_table_privilege(
    'authenticated',
    'public.question_revisions',
    'select'
  ),
  'authoring rows and answer keys are not client-readable'
);

insert into auth.users (id, email)
values
  ('90000000-0000-4000-8000-000000000001', 'rls-user-1@example.invalid'),
  ('90000000-0000-4000-8000-000000000002', 'rls-user-2@example.invalid'),
  ('90000000-0000-4000-8000-000000000003', 'rls-user-3@example.invalid');

insert into public.profiles (user_id, display_name)
values
  ('90000000-0000-4000-8000-000000000001', 'User One'),
  ('90000000-0000-4000-8000-000000000002', 'User Two');

set local role authenticated;
set local "request.jwt.claim.sub" = '90000000-0000-4000-8000-000000000001';
set local "request.jwt.claim.role" = 'authenticated';

select results_eq(
  $$select user_id::text from public.profiles order by user_id$$,
  $$values ('90000000-0000-4000-8000-000000000001'::text)$$,
  'a user sees only their own profile'
);

select results_eq(
  $$
    with updated as (
      update public.profiles
      set display_name = 'Updated One'
      where user_id = '90000000-0000-4000-8000-000000000001'
      returning 1
    )
    select count(*) from updated
  $$,
  array[1::bigint],
  'a user can update their own profile'
);

select results_eq(
  $$
    with updated as (
      update public.profiles
      set display_name = 'Unauthorized Update'
      where user_id = '90000000-0000-4000-8000-000000000002'
      returning 1
    )
    select count(*) from updated
  $$,
  array[0::bigint],
  'a user cannot update another profile'
);

select throws_ok(
  $$
    insert into public.profiles (user_id, display_name)
    values ('90000000-0000-4000-8000-000000000003', 'Unauthorized Insert')
  $$,
  '42501',
  null,
  'a user cannot insert another user profile'
);

select is(
  (select count(*) from public.domains),
  3::bigint,
  'authenticated clients can read active blueprint domains'
);

select * from finish();
rollback;
