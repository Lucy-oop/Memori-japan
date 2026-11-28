-- Memori: "Already know" archive.
-- A learner can take a Goi or Kanji card out of rotation for good. Archived
-- cards leave every study queue, due count, the mistakes list and the
-- cumulative sampler. Restoring deletes the row; the card's FSRS history in
-- card_states is untouched, so it comes back where it left off.

create table public.archived_cards (
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  track        public.study_track not null,
  card_id      text not null,
  archived_at  timestamptz not null default now(),
  primary key (user_id, track, card_id)
);

alter table public.archived_cards enable row level security;

create policy "archived_cards: read own" on public.archived_cards
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "archived_cards: insert own" on public.archived_cards
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "archived_cards: delete own" on public.archived_cards
  for delete to authenticated using ((select auth.uid()) = user_id);
