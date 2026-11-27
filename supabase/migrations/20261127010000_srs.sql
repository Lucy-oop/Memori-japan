-- Memori: per-level plans and spaced-repetition progress.
-- Content (Kanji, Goi, Grammar) is built into the app; these tables hold only
-- each learner's own progress. RLS: every row belongs to auth.uid().

-- Where the learner started in each level's 6-week plan.
-- profiles.target_level is the *active* level; one row here per level opened.
create table public.level_plans (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  level       public.jlpt_level not null,
  start_week  smallint not null default 1 check (start_week between 1 and 6),
  start_day   smallint not null default 1 check (start_day between 1 and 7),
  started_at  timestamptz not null default now(),
  primary key (user_id, level)
);

alter table public.level_plans enable row level security;

create policy "level_plans: read own" on public.level_plans
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "level_plans: insert own" on public.level_plans
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "level_plans: update own" on public.level_plans
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Existing learners: carry their onboarding choice over as their first plan.
insert into public.level_plans (user_id, level, start_week, start_day)
select id, target_level, start_week, start_day
from public.profiles
where target_level is not null
on conflict do nothing;

-- FSRS memory state per learner, track and card (ts-fsrs v6 / FSRS-7 fields).
create type public.study_track as enum ('kanji', 'goi');

create table public.card_states (
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  track            public.study_track not null,
  card_id          text not null,
  state            smallint not null check (state between 0 and 3),
  schedule_status  text not null default 'new',
  due_at           timestamptz not null,
  last_review_at   timestamptz,
  stability        double precision not null default 0,
  stability_fast   double precision not null default 0,
  difficulty       double precision not null default 0,
  scheduled_days   double precision not null default 0,
  learning_step    smallint not null default 0,
  reps             integer not null default 0,
  lapses           integer not null default 0,
  updated_at       timestamptz not null default now(),
  primary key (user_id, track, card_id)
);

create index card_states_due_idx on public.card_states (user_id, track, due_at);

alter table public.card_states enable row level security;

create policy "card_states: read own" on public.card_states
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "card_states: insert own" on public.card_states
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "card_states: update own" on public.card_states
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "card_states: delete own" on public.card_states
  for delete to authenticated using ((select auth.uid()) = user_id);

create trigger card_states_set_updated_at
  before update on public.card_states
  for each row execute function public.set_updated_at();

-- Append-only review history. client_id lets the offline sync queue resend
-- safely: a duplicate insert is ignored (ON CONFLICT DO NOTHING).
create table public.review_logs (
  id            bigint generated always as identity primary key,
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  track         public.study_track not null,
  card_id       text not null,
  rating        smallint not null check (rating between 1 and 4),
  state_before  smallint not null check (state_before between 0 and 3),
  due_before    timestamptz not null,
  reviewed_at   timestamptz not null,
  duration_ms   integer check (duration_ms >= 0),
  client_id     uuid not null unique
);

create index review_logs_user_time_idx on public.review_logs (user_id, track, reviewed_at);

alter table public.review_logs enable row level security;

create policy "review_logs: read own" on public.review_logs
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "review_logs: insert own" on public.review_logs
  for insert to authenticated with check ((select auth.uid()) = user_id);
