-- Memori: practice-gym checkpoints.
-- The checkpoint is the lesson the learner has reached in class or in their
-- textbook (e.g. N3 · W2D6). Everything up to it, plus every easier level, is
-- unlocked for practice. One shared checkpoint per level, with optional
-- per-track overrides (same level, different week/day).
--
-- Columns are nullable: null checkpoint = not set yet. The app then uses the
-- learner's current computed lesson and saves it on first visit, so existing
-- learners never jump backwards.

alter table public.level_plans
  add column checkpoint_week   smallint check (checkpoint_week between 1 and 6),
  add column checkpoint_day    smallint check (checkpoint_day between 1 and 7),
  add column goi_week          smallint check (goi_week between 1 and 6),
  add column goi_day           smallint check (goi_day between 1 and 7),
  add column kanji_week        smallint check (kanji_week between 1 and 6),
  add column kanji_day         smallint check (kanji_day between 1 and 7),
  add column grammar_week      smallint check (grammar_week between 1 and 6),
  add column grammar_day       smallint check (grammar_day between 1 and 7),
  add column checkpoint_set_at timestamptz,
  -- Week and day are always set together.
  add constraint level_plans_checkpoint_pair check ((checkpoint_week is null) = (checkpoint_day is null)),
  add constraint level_plans_goi_pair check ((goi_week is null) = (goi_day is null)),
  add constraint level_plans_kanji_pair check ((kanji_week is null) = (kanji_day is null)),
  add constraint level_plans_grammar_pair check ((grammar_week is null) = (grammar_day is null));
