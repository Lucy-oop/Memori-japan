-- Memori: grammar answers (MC quiz + 作文 self-grades) and the mistakes list.
-- No FSRS here: an item is "in mistakes" after a wrong / missed answer and
-- leaves after two right answers in a row (see src/lib/grammar/progress.ts).
-- RLS: every row belongs to auth.uid().

create type public.grammar_kind as enum ('mc', 'sakubun');
create type public.grammar_result as enum ('right', 'close', 'wrong');

-- Current state per learner and item (a question id or a 作文 sentence id).
create table public.grammar_states (
  user_id           uuid not null default auth.uid() references auth.users (id) on delete cascade,
  item_id           text not null,
  kind              public.grammar_kind not null,
  attempts          integer not null default 0 check (attempts >= 0),
  streak            integer not null default 0 check (streak >= 0),
  in_mistakes       boolean not null default false,
  last_result       public.grammar_result not null,
  last_answered_at  timestamptz not null,
  updated_at        timestamptz not null default now(),
  primary key (user_id, item_id)
);

create index grammar_states_mistakes_idx on public.grammar_states (user_id) where in_mistakes;

alter table public.grammar_states enable row level security;

create policy "grammar_states: read own" on public.grammar_states
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "grammar_states: insert own" on public.grammar_states
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "grammar_states: update own" on public.grammar_states
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "grammar_states: delete own" on public.grammar_states
  for delete to authenticated using ((select auth.uid()) = user_id);

create trigger grammar_states_set_updated_at
  before update on public.grammar_states
  for each row execute function public.set_updated_at();

-- Append-only answer history; client_id makes offline re-sends idempotent.
create table public.grammar_attempts (
  id            bigint generated always as identity primary key,
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  item_id       text not null,
  kind          public.grammar_kind not null,
  result        public.grammar_result not null,
  -- MC: index of the chosen option (0–3). Null for 作文.
  choice        smallint check (choice between 0 and 3),
  answered_at   timestamptz not null,
  duration_ms   integer check (duration_ms >= 0),
  client_id     uuid not null unique,
  check ((kind = 'mc') = (choice is not null)),
  check (kind = 'sakubun' or result <> 'close')
);

create index grammar_attempts_user_time_idx on public.grammar_attempts (user_id, answered_at);

alter table public.grammar_attempts enable row level security;

create policy "grammar_attempts: read own" on public.grammar_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "grammar_attempts: insert own" on public.grammar_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
