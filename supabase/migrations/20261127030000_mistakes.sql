-- Memori: one mistakes rule for every track (see src/lib/mistakes.ts).
-- A wrong answer / Again puts an item in Mistakes; right answers on two later
-- days (max one step per calendar day) clear it. Hard / Close reset the run.

-- Goi / Kanji: mistakes state next to the FSRS state.
alter table public.card_states
  add column in_mistakes     boolean  not null default false,
  add column mistake_streak  smallint not null default 0 check (mistake_streak >= 0),
  add column misses          integer  not null default 0 check (misses >= 0),
  -- Learner's local calendar day of the last miss or clearing step.
  add column last_step_on    date;

create index card_states_mistakes_idx on public.card_states (user_id, track) where in_mistakes;

-- Grammar MC / 作文: miss count and the once-per-day step date.
alter table public.grammar_states
  add column misses        integer not null default 0 check (misses >= 0),
  add column last_step_on  date;

-- Items already in mistakes were missed at least once.
update public.grammar_states set misses = 1 where in_mistakes and misses = 0;
