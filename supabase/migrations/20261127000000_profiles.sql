-- Memori: learner profiles (one row per auth user).
-- Holds the onboarding choices: target JLPT level, where the learner starts in
-- the Soumatome 6-week × 7-day plan, and how many new FSRS cards per day.

create type public.jlpt_level as enum ('N5', 'N4', 'N3', 'N2');

create table public.profiles (
  id               uuid primary key references auth.users (id) on delete cascade,
  display_name     text,
  locale           text not null default 'en' check (locale in ('en', 'my')),
  target_level     public.jlpt_level,
  start_week       smallint not null default 1 check (start_week between 1 and 6),
  start_day        smallint not null default 1 check (start_day between 1 and 7),
  daily_new_limit  smallint not null default 20 check (daily_new_limit between 5 and 100),
  onboarded_at     timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

comment on table public.profiles is 'Learner settings chosen during onboarding.';

-- Row Level Security: a learner can only see and change their own profile.
alter table public.profiles enable row level security;

create policy "profiles: read own"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "profiles: insert own"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "profiles: update own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Keep updated_at current.
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Create an empty profile whenever someone signs up (Google or email).
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
