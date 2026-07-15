create schema if not exists private;

revoke all on schema private from public;
revoke all on schema private from anon, authenticated;

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = statement_timestamp();
  return new;
end;
$$;

create or replace function private.prevent_published_row_changes()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.status = 'published' then
    raise exception 'Published records are immutable.' using errcode = '55000';
  end if;

  if tg_op = 'DELETE' then
    return old;
  end if;

  return new;
end;
$$;

create table public.exam_versions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  effective_from date not null,
  effective_to date,
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint exam_versions_code_format check (code ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint exam_versions_date_order check (
    effective_to is null or effective_to >= effective_from
  ),
  constraint exam_versions_status check (status in ('draft', 'active', 'retired'))
);

create table public.domains (
  id uuid primary key default gen_random_uuid(),
  exam_version_id uuid not null references public.exam_versions (id) on delete restrict,
  code text not null,
  name text not null,
  weight_percent numeric(5, 2) not null,
  position smallint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint domains_code_format check (code ~ '^[a-z0-9]+(?:_[a-z0-9]+)*$'),
  constraint domains_weight_range check (weight_percent > 0 and weight_percent <= 100),
  constraint domains_position_positive check (position > 0),
  constraint domains_exam_code_unique unique (exam_version_id, code),
  constraint domains_exam_position_unique unique (exam_version_id, position),
  constraint domains_exam_id_unique unique (exam_version_id, id)
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  exam_version_id uuid not null,
  domain_id uuid not null,
  code text not null,
  name text not null,
  position smallint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tasks_domain_exam_fkey foreign key (exam_version_id, domain_id)
    references public.domains (exam_version_id, id) on delete restrict,
  constraint tasks_code_format check (code ~ '^[a-z0-9]+(?:_[a-z0-9]+)*$'),
  constraint tasks_position_positive check (position > 0),
  constraint tasks_exam_code_unique unique (exam_version_id, code),
  constraint tasks_domain_position_unique unique (domain_id, position),
  constraint tasks_exam_id_unique unique (exam_version_id, id)
);

create table public.micro_skills (
  id uuid primary key default gen_random_uuid(),
  exam_version_id uuid not null,
  task_id uuid not null,
  code text not null,
  name text not null,
  description text,
  position smallint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint micro_skills_task_exam_fkey foreign key (exam_version_id, task_id)
    references public.tasks (exam_version_id, id) on delete restrict,
  constraint micro_skills_code_format check (code ~ '^[a-z0-9]+(?:_[a-z0-9]+)*$'),
  constraint micro_skills_position_positive check (position > 0),
  constraint micro_skills_task_code_unique unique (task_id, code),
  constraint micro_skills_task_position_unique unique (task_id, position),
  constraint micro_skills_exam_id_unique unique (exam_version_id, id)
);

create table public.reasoning_patterns (
  id uuid primary key default gen_random_uuid(),
  exam_version_id uuid not null references public.exam_versions (id) on delete restrict,
  code text not null,
  name text not null,
  description text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint reasoning_patterns_code_format check (code ~ '^[a-z0-9]+(?:_[a-z0-9]+)*$'),
  constraint reasoning_patterns_exam_code_unique unique (exam_version_id, code)
);

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  timezone text not null default 'UTC',
  locale text not null default 'en',
  exam_target_date date,
  weekly_minutes integer,
  preferred_session_minutes integer,
  experience_profile jsonb not null default '{}'::jsonb,
  onboarding_completed_at timestamptz,
  active_exam_version_id uuid references public.exam_versions (id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_display_name_length check (
    display_name is null or char_length(trim(display_name)) between 1 and 100
  ),
  constraint profiles_weekly_minutes_range check (
    weekly_minutes is null or weekly_minutes between 0 and 10080
  ),
  constraint profiles_session_minutes_range check (
    preferred_session_minutes is null or preferred_session_minutes between 5 and 240
  ),
  constraint profiles_experience_profile_object check (
    jsonb_typeof(experience_profile) = 'object'
  )
);

create index profiles_active_exam_version_id_idx
  on public.profiles (active_exam_version_id);

create table public.user_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  notifications_enabled boolean not null default false,
  study_days smallint[] not null default '{}'::smallint[],
  accessibility_preferences jsonb not null default '{}'::jsonb,
  privacy_preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_preferences_study_days_valid check (
    study_days <@ array[0, 1, 2, 3, 4, 5, 6]::smallint[]
  ),
  constraint user_preferences_accessibility_object check (
    jsonb_typeof(accessibility_preferences) = 'object'
  ),
  constraint user_preferences_privacy_object check (
    jsonb_typeof(privacy_preferences) = 'object'
  )
);

create table public.sources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  publisher text not null,
  source_type text not null,
  url text,
  edition text,
  publication_date date,
  license_notes text,
  usage_notes text not null,
  status text not null default 'draft',
  created_by_user_id uuid references auth.users (id) on delete set null,
  reviewed_by_user_id uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sources_type check (
    source_type in ('official_reference', 'licensed', 'internal_original', 'other')
  ),
  constraint sources_url_format check (url is null or url ~ '^https?://'),
  constraint sources_status check (status in ('draft', 'verified', 'retired')),
  constraint sources_reviewer_separation check (
    reviewed_by_user_id is null or reviewed_by_user_id is distinct from created_by_user_id
  )
);

create index sources_created_by_user_id_idx
  on public.sources (created_by_user_id);
create index sources_reviewed_by_user_id_idx
  on public.sources (reviewed_by_user_id);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  exam_version_id uuid not null references public.exam_versions (id) on delete restrict,
  slug text not null,
  current_revision_id uuid,
  retired_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lessons_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint lessons_exam_slug_unique unique (exam_version_id, slug)
);

create table public.lesson_revisions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  revision_number integer not null,
  title text not null,
  body jsonb not null,
  objectives text[] not null default '{}'::text[],
  estimated_minutes smallint not null,
  difficulty text not null,
  status text not null default 'draft',
  originality_attested boolean not null default false,
  author_user_id uuid references auth.users (id) on delete set null,
  reviewer_user_id uuid references auth.users (id) on delete set null,
  content_hash text,
  effective_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lesson_revisions_number_positive check (revision_number > 0),
  constraint lesson_revisions_body_object check (jsonb_typeof(body) = 'object'),
  constraint lesson_revisions_estimated_minutes_range check (estimated_minutes between 1 and 240),
  constraint lesson_revisions_difficulty check (difficulty in ('easy', 'medium', 'difficult', 'expert')),
  constraint lesson_revisions_status check (
    status in ('draft', 'in_review', 'changes_requested', 'approved', 'published')
  ),
  constraint lesson_revisions_reviewer_separation check (
    reviewer_user_id is null or reviewer_user_id is distinct from author_user_id
  ),
  constraint lesson_revisions_hash_format check (
    content_hash is null or content_hash ~ '^[0-9a-f]{64}$'
  ),
  constraint lesson_revisions_publish_metadata check (
    status not in ('approved', 'published')
    or (
      originality_attested
      and author_user_id is not null
      and reviewer_user_id is not null
      and content_hash is not null
    )
  ),
  constraint lesson_revisions_published_at check (
    status <> 'published' or published_at is not null
  ),
  constraint lesson_revisions_lesson_number_unique unique (lesson_id, revision_number),
  constraint lesson_revisions_lesson_id_unique unique (lesson_id, id)
);

alter table public.lessons
  add constraint lessons_current_revision_fkey
  foreign key (id, current_revision_id)
  references public.lesson_revisions (lesson_id, id)
  deferrable initially deferred;

create index lessons_current_revision_id_idx
  on public.lessons (current_revision_id);
create index lesson_revisions_author_user_id_idx
  on public.lesson_revisions (author_user_id);
create index lesson_revisions_reviewer_user_id_idx
  on public.lesson_revisions (reviewer_user_id);

create table public.lesson_sources (
  lesson_revision_id uuid not null references public.lesson_revisions (id) on delete cascade,
  source_id uuid not null references public.sources (id) on delete restrict,
  usage_note text not null,
  created_at timestamptz not null default now(),
  primary key (lesson_revision_id, source_id)
);

create index lesson_sources_source_id_idx
  on public.lesson_sources (source_id);

create table public.lesson_mappings (
  id uuid primary key default gen_random_uuid(),
  lesson_revision_id uuid not null references public.lesson_revisions (id) on delete cascade,
  micro_skill_id uuid not null references public.micro_skills (id) on delete restrict,
  reasoning_pattern_id uuid references public.reasoning_patterns (id) on delete restrict,
  delivery_approach text not null,
  created_at timestamptz not null default now(),
  constraint lesson_mappings_delivery_approach check (
    delivery_approach in ('predictive', 'adaptive', 'hybrid', 'approach_agnostic')
  ),
  constraint lesson_mappings_unique unique nulls not distinct (
    lesson_revision_id,
    micro_skill_id,
    reasoning_pattern_id,
    delivery_approach
  )
);

create index lesson_mappings_micro_skill_id_idx
  on public.lesson_mappings (micro_skill_id);
create index lesson_mappings_reasoning_pattern_id_idx
  on public.lesson_mappings (reasoning_pattern_id);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  exam_version_id uuid not null references public.exam_versions (id) on delete restrict,
  slug text not null,
  current_revision_id uuid,
  retired_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint questions_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint questions_exam_slug_unique unique (exam_version_id, slug)
);

create table public.question_revisions (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions (id) on delete cascade,
  revision_number integer not null,
  question_type text not null,
  stem jsonb not null,
  instructions text,
  difficulty text not null,
  cognitive_level text not null,
  estimated_seconds smallint not null,
  correct_response jsonb not null,
  decision_sequence jsonb not null,
  clues text[] not null default '{}'::text[],
  traps text[] not null default '{}'::text[],
  accessibility_text text,
  status text not null default 'draft',
  originality_attested boolean not null default false,
  author_user_id uuid references auth.users (id) on delete set null,
  reviewer_user_id uuid references auth.users (id) on delete set null,
  content_hash text,
  effective_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint question_revisions_number_positive check (revision_number > 0),
  constraint question_revisions_type check (
    question_type in ('single_response', 'multiple_response')
  ),
  constraint question_revisions_stem_object check (jsonb_typeof(stem) = 'object'),
  constraint question_revisions_correct_response_object check (
    jsonb_typeof(correct_response) = 'object'
  ),
  constraint question_revisions_decision_sequence_array check (
    jsonb_typeof(decision_sequence) = 'array'
  ),
  constraint question_revisions_difficulty check (
    difficulty in ('easy', 'medium', 'difficult', 'expert')
  ),
  constraint question_revisions_cognitive_level check (
    cognitive_level in ('understand', 'apply', 'analyze', 'evaluate')
  ),
  constraint question_revisions_estimated_seconds_range check (
    estimated_seconds between 15 and 600
  ),
  constraint question_revisions_status check (
    status in ('draft', 'in_review', 'changes_requested', 'approved', 'published')
  ),
  constraint question_revisions_reviewer_separation check (
    reviewer_user_id is null or reviewer_user_id is distinct from author_user_id
  ),
  constraint question_revisions_hash_format check (
    content_hash is null or content_hash ~ '^[0-9a-f]{64}$'
  ),
  constraint question_revisions_publish_metadata check (
    status not in ('approved', 'published')
    or (
      originality_attested
      and author_user_id is not null
      and reviewer_user_id is not null
      and content_hash is not null
    )
  ),
  constraint question_revisions_published_at check (
    status <> 'published' or published_at is not null
  ),
  constraint question_revisions_question_number_unique unique (question_id, revision_number),
  constraint question_revisions_question_id_unique unique (question_id, id)
);

alter table public.questions
  add constraint questions_current_revision_fkey
  foreign key (id, current_revision_id)
  references public.question_revisions (question_id, id)
  deferrable initially deferred;

create index questions_current_revision_id_idx
  on public.questions (current_revision_id);
create index question_revisions_author_user_id_idx
  on public.question_revisions (author_user_id);
create index question_revisions_reviewer_user_id_idx
  on public.question_revisions (reviewer_user_id);

create table public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_revision_id uuid not null references public.question_revisions (id) on delete cascade,
  option_key text not null,
  position smallint not null,
  option_text text not null,
  rationale text not null,
  created_at timestamptz not null default now(),
  constraint question_options_key_format check (option_key ~ '^[a-z0-9]+$'),
  constraint question_options_position_positive check (position > 0),
  constraint question_options_revision_key_unique unique (question_revision_id, option_key),
  constraint question_options_revision_position_unique unique (question_revision_id, position)
);

create table public.question_sources (
  question_revision_id uuid not null references public.question_revisions (id) on delete cascade,
  source_id uuid not null references public.sources (id) on delete restrict,
  usage_note text not null,
  created_at timestamptz not null default now(),
  primary key (question_revision_id, source_id)
);

create index question_sources_source_id_idx
  on public.question_sources (source_id);

create table public.question_mappings (
  id uuid primary key default gen_random_uuid(),
  question_revision_id uuid not null references public.question_revisions (id) on delete cascade,
  micro_skill_id uuid not null references public.micro_skills (id) on delete restrict,
  reasoning_pattern_id uuid references public.reasoning_patterns (id) on delete restrict,
  delivery_approach text not null,
  created_at timestamptz not null default now(),
  constraint question_mappings_delivery_approach check (
    delivery_approach in ('predictive', 'adaptive', 'hybrid', 'approach_agnostic')
  ),
  constraint question_mappings_unique unique nulls not distinct (
    question_revision_id,
    micro_skill_id,
    reasoning_pattern_id,
    delivery_approach
  )
);

create index question_mappings_micro_skill_id_idx
  on public.question_mappings (micro_skill_id);
create index question_mappings_reasoning_pattern_id_idx
  on public.question_mappings (reasoning_pattern_id);

create table public.content_releases (
  id uuid primary key default gen_random_uuid(),
  exam_version_id uuid not null references public.exam_versions (id) on delete restrict,
  version text not null,
  status text not null default 'draft',
  manifest_hash text,
  minimum_app_version text not null,
  rollback_of_release_id uuid references public.content_releases (id) on delete restrict,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint content_releases_version_format check (version ~ '^[0-9]{4}\.[0-9]{2}\.[0-9]+$'),
  constraint content_releases_status check (status in ('draft', 'validated', 'published')),
  constraint content_releases_hash_format check (
    manifest_hash is null or manifest_hash ~ '^[0-9a-f]{64}$'
  ),
  constraint content_releases_publish_metadata check (
    status <> 'published' or (manifest_hash is not null and published_at is not null)
  ),
  constraint content_releases_exam_version_unique unique (exam_version_id, version)
);

create index content_releases_rollback_of_release_id_idx
  on public.content_releases (rollback_of_release_id);

create table public.content_release_items (
  id bigint generated always as identity primary key,
  release_id uuid not null references public.content_releases (id) on delete cascade,
  lesson_revision_id uuid references public.lesson_revisions (id) on delete restrict,
  question_revision_id uuid references public.question_revisions (id) on delete restrict,
  position integer not null,
  created_at timestamptz not null default now(),
  constraint content_release_items_exactly_one_revision check (
    num_nonnulls(lesson_revision_id, question_revision_id) = 1
  ),
  constraint content_release_items_position_positive check (position > 0),
  constraint content_release_items_release_position_unique unique (release_id, position)
);

create unique index content_release_items_lesson_unique_idx
  on public.content_release_items (release_id, lesson_revision_id)
  where lesson_revision_id is not null;
create unique index content_release_items_question_unique_idx
  on public.content_release_items (release_id, question_revision_id)
  where question_revision_id is not null;
create index content_release_items_lesson_revision_id_idx
  on public.content_release_items (lesson_revision_id);
create index content_release_items_question_revision_id_idx
  on public.content_release_items (question_revision_id);

create or replace function private.validate_release_item()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  release_exam_version_id uuid;
  item_exam_version_id uuid;
  item_status text;
begin
  select exam_version_id
  into release_exam_version_id
  from public.content_releases
  where id = new.release_id;

  if new.lesson_revision_id is not null then
    select l.exam_version_id, lr.status
    into item_exam_version_id, item_status
    from public.lesson_revisions as lr
    join public.lessons as l on l.id = lr.lesson_id
    where lr.id = new.lesson_revision_id;
  else
    select q.exam_version_id, qr.status
    into item_exam_version_id, item_status
    from public.question_revisions as qr
    join public.questions as q on q.id = qr.question_id
    where qr.id = new.question_revision_id;
  end if;

  if item_exam_version_id is distinct from release_exam_version_id then
    raise exception 'Release items must belong to the release exam version.' using errcode = '23514';
  end if;

  if item_status not in ('approved', 'published') then
    raise exception 'Only approved or published revisions may be added to a release.' using errcode = '23514';
  end if;

  return new;
end;
$$;

create or replace function private.prevent_published_release_item_changes()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  release_status text;
  target_release_id uuid;
begin
  target_release_id = case when tg_op = 'DELETE' then old.release_id else new.release_id end;

  select status
  into release_status
  from public.content_releases
  where id = target_release_id;

  if release_status = 'published' then
    raise exception 'Published release items are immutable.' using errcode = '55000';
  end if;

  if tg_op = 'DELETE' then
    return old;
  end if;

  return new;
end;
$$;

create or replace function private.validate_release_publish()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'published' and old.status is distinct from 'published' then
    if not exists (
      select 1
      from public.content_release_items
      where release_id = new.id
    ) then
      raise exception 'A release must contain at least one approved item before publishing.' using errcode = '23514';
    end if;

    if exists (
      select 1
      from public.content_release_items as cri
      left join public.lesson_revisions as lr
        on lr.id = cri.lesson_revision_id
      left join public.question_revisions as qr
        on qr.id = cri.question_revision_id
      where cri.release_id = new.id
        and coalesce(lr.status, qr.status) <> 'published'
    ) then
      raise exception 'Every revision in a published release must already be published.' using errcode = '23514';
    end if;
  end if;

  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function private.set_updated_at();

create trigger user_preferences_set_updated_at
before update on public.user_preferences
for each row execute function private.set_updated_at();

create trigger exam_versions_set_updated_at
before update on public.exam_versions
for each row execute function private.set_updated_at();

create trigger domains_set_updated_at
before update on public.domains
for each row execute function private.set_updated_at();

create trigger tasks_set_updated_at
before update on public.tasks
for each row execute function private.set_updated_at();

create trigger micro_skills_set_updated_at
before update on public.micro_skills
for each row execute function private.set_updated_at();

create trigger reasoning_patterns_set_updated_at
before update on public.reasoning_patterns
for each row execute function private.set_updated_at();

create trigger sources_set_updated_at
before update on public.sources
for each row execute function private.set_updated_at();

create trigger lessons_set_updated_at
before update on public.lessons
for each row execute function private.set_updated_at();

create trigger lesson_revisions_set_updated_at
before update on public.lesson_revisions
for each row execute function private.set_updated_at();

create trigger questions_set_updated_at
before update on public.questions
for each row execute function private.set_updated_at();

create trigger question_revisions_set_updated_at
before update on public.question_revisions
for each row execute function private.set_updated_at();

create trigger content_releases_set_updated_at
before update on public.content_releases
for each row execute function private.set_updated_at();

create trigger lesson_revisions_immutable_when_published
before update or delete on public.lesson_revisions
for each row execute function private.prevent_published_row_changes();

create trigger question_revisions_immutable_when_published
before update or delete on public.question_revisions
for each row execute function private.prevent_published_row_changes();

create trigger content_releases_immutable_when_published
before update or delete on public.content_releases
for each row execute function private.prevent_published_row_changes();

create trigger content_releases_validate_publish
before update on public.content_releases
for each row execute function private.validate_release_publish();

create trigger content_release_items_validate
before insert or update on public.content_release_items
for each row execute function private.validate_release_item();

create trigger content_release_items_immutable_when_published
before update or delete on public.content_release_items
for each row execute function private.prevent_published_release_item_changes();

alter table public.exam_versions enable row level security;
alter table public.domains enable row level security;
alter table public.tasks enable row level security;
alter table public.micro_skills enable row level security;
alter table public.reasoning_patterns enable row level security;
alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.sources enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_revisions enable row level security;
alter table public.lesson_sources enable row level security;
alter table public.lesson_mappings enable row level security;
alter table public.questions enable row level security;
alter table public.question_revisions enable row level security;
alter table public.question_options enable row level security;
alter table public.question_sources enable row level security;
alter table public.question_mappings enable row level security;
alter table public.content_releases enable row level security;
alter table public.content_release_items enable row level security;

revoke all on table
  public.exam_versions,
  public.domains,
  public.tasks,
  public.micro_skills,
  public.reasoning_patterns,
  public.profiles,
  public.user_preferences,
  public.sources,
  public.lessons,
  public.lesson_revisions,
  public.lesson_sources,
  public.lesson_mappings,
  public.questions,
  public.question_revisions,
  public.question_options,
  public.question_sources,
  public.question_mappings,
  public.content_releases,
  public.content_release_items
from anon, authenticated;

grant select on table
  public.exam_versions,
  public.domains,
  public.tasks,
  public.micro_skills,
  public.reasoning_patterns
to anon, authenticated;

grant select, insert, update on table
  public.profiles,
  public.user_preferences
to authenticated;

create policy active_exam_versions_read
on public.exam_versions
for select
to anon, authenticated
using (status = 'active');

create policy active_domains_read
on public.domains
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.exam_versions
    where exam_versions.id = domains.exam_version_id
      and exam_versions.status = 'active'
  )
);

create policy active_tasks_read
on public.tasks
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.exam_versions
    where exam_versions.id = tasks.exam_version_id
      and exam_versions.status = 'active'
  )
);

create policy active_micro_skills_read
on public.micro_skills
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.exam_versions
    where exam_versions.id = micro_skills.exam_version_id
      and exam_versions.status = 'active'
  )
);

create policy active_reasoning_patterns_read
on public.reasoning_patterns
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.exam_versions
    where exam_versions.id = reasoning_patterns.exam_version_id
      and exam_versions.status = 'active'
  )
);

create policy profiles_select_own
on public.profiles
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy profiles_insert_own
on public.profiles
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy profiles_update_own
on public.profiles
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy user_preferences_select_own
on public.user_preferences
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy user_preferences_insert_own
on public.user_preferences
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy user_preferences_update_own
on public.user_preferences
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

revoke execute on all functions in schema private from public, anon, authenticated;

alter default privileges in schema private
revoke execute on functions from public;
