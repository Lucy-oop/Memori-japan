-- Memori: Day 7 weekly tests (実戦問題).
-- One row per take, append-only (no update / delete policies). Scores are kept
-- per track so Home, Study and (later) Stats can show the best result and
-- level readiness. `missed` holds the paper's question ids that were wrong.
-- client_id makes the offline queue's re-sends safe.

create table public.week_tests (
  id             bigint generated always as identity primary key,
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  level          public.jlpt_level not null,
  week           smallint not null check (week between 1 and 6),
  kanji_right    smallint not null check (kanji_right >= 0),
  kanji_total    smallint not null check (kanji_total >= kanji_right),
  goi_right      smallint not null check (goi_right >= 0),
  goi_total      smallint not null check (goi_total >= goi_right),
  grammar_right  smallint not null check (grammar_right >= 0),
  grammar_total  smallint not null check (grammar_total >= grammar_right),
  missed         text[] not null default '{}',
  taken_at       timestamptz not null default now(),
  client_id      uuid not null unique
);

create index week_tests_user_level_idx on public.week_tests (user_id, level, week);

alter table public.week_tests enable row level security;

create policy "week_tests: read own" on public.week_tests
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "week_tests: insert own" on public.week_tests
  for insert to authenticated with check ((select auth.uid()) = user_id);
