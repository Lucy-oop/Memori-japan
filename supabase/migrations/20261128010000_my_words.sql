-- Memori: words a learner saved from the Study Lens (/translate).
--
-- card_id is the id the card uses in card_states / review_logs:
--   * a built-in card's id (e.g. 'n3-v-chuusha', 'n3-k-ginkou') when the word
--     is already in Memori's decks: saving it puts that card into reviews;
--   * 'u-<uuid>' for a personal Goi card made from the translation, whose
--     content lives in the columns below.
-- Personal cards are always Goi; built-in ones keep their own track.

create table public.my_words (
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  card_id      text not null,
  track        public.study_track not null default 'goi',
  builtin      boolean not null default false,
  word         text not null,
  reading      text not null,
  pos          text not null default 'noun',
  meaning_my   text not null,
  meaning_en   text not null,
  example_ja   text not null default '',
  example_my   text not null default '',
  example_en   text not null default '',
  created_at   timestamptz not null default now(),
  primary key (user_id, card_id),
  check (builtin or (card_id like 'u-%' and track = 'goi'))
);

-- The same word can't be saved twice.
create unique index my_words_word_idx on public.my_words (user_id, word, reading);

alter table public.my_words enable row level security;

create policy "my_words: read own" on public.my_words
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "my_words: insert own" on public.my_words
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "my_words: update own" on public.my_words
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "my_words: delete own" on public.my_words
  for delete to authenticated using ((select auth.uid()) = user_id);
