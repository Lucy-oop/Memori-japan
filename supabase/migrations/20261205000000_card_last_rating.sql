-- Each card's most recent rating (1 Again · 2 Hard · 3 Good · 4 Easy).
-- Random mix leaves out cards whose last rating was Easy.
-- RLS: card_states already has row level security with own-row policies
-- (20261127010000_srs.sql); a new column needs no new policy.

alter table public.card_states
  add column if not exists last_rating smallint check (last_rating between 1 and 4);

-- Backfill from each card's latest review log.
update public.card_states cs
set last_rating = latest.rating
from (
  select distinct on (user_id, track, card_id) user_id, track, card_id, rating
  from public.review_logs
  order by user_id, track, card_id, reviewed_at desc
) latest
where cs.user_id = latest.user_id
  and cs.track = latest.track
  and cs.card_id = latest.card_id
  and cs.last_rating is null;
