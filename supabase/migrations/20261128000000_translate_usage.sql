-- Memori: Study Lens (/translate) daily credits.
-- One row per translation request. A credit counts unless the request failed
-- (failed = refunded). The day is the Japan calendar day (resets 00:00 JST).
--
-- Learners can read their own rows but never write them directly: the
-- /api/translate route uses the two security-definer functions below, which
-- only ever act on the caller's own rows (auth.uid()).

create type public.translate_status as enum ('pending', 'done', 'failed');

create table public.translate_usage (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day         date not null,
  status      public.translate_status not null default 'pending',
  created_at  timestamptz not null default now()
);

create index translate_usage_user_day_idx on public.translate_usage (user_id, day);

alter table public.translate_usage enable row level security;

-- Read-only for learners (the page shows how many credits are left).
create policy "translate_usage: read own" on public.translate_usage
  for select to authenticated using ((select auth.uid()) = user_id);

-- Japan calendar day for "today".
create or replace function public.translate_today()
returns date
language sql
stable
set search_path = ''
as $$
  select (now() at time zone 'Asia/Tokyo')::date;
$$;

-- Takes one credit if any are left today. Returns the new request id and the
-- credits left after this one; request_id is null when the limit is reached.
-- A per-user advisory lock makes the check-and-insert atomic.
create or replace function public.start_translate_request(p_limit integer)
returns table (request_id uuid, remaining integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid  uuid := auth.uid();
  d    date := public.translate_today();
  used integer;
  rid  uuid;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  perform pg_advisory_xact_lock(hashtext('translate:' || uid::text));

  select count(*) into used
  from public.translate_usage u
  where u.user_id = uid and u.day = d and u.status <> 'failed';

  if used >= p_limit then
    return query select null::uuid, 0;
    return;
  end if;

  insert into public.translate_usage (user_id, day) values (uid, d) returning id into rid;
  return query select rid, p_limit - used - 1;
end;
$$;

-- Settles a pending request: ok = true keeps the credit, ok = false refunds it.
-- Returns false if the request wasn't pending (already settled or not yours);
-- the route then withholds the result.
create or replace function public.finish_translate_request(p_id uuid, p_ok boolean)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  changed integer;
begin
  update public.translate_usage
     set status = case when p_ok then 'done'::public.translate_status else 'failed'::public.translate_status end
   where id = p_id and user_id = auth.uid() and status = 'pending';
  get diagnostics changed = row_count;
  return changed = 1;
end;
$$;

revoke all on function public.start_translate_request(integer) from public, anon;
revoke all on function public.finish_translate_request(uuid, boolean) from public, anon;
grant execute on function public.start_translate_request(integer) to authenticated;
grant execute on function public.finish_translate_request(uuid, boolean) to authenticated;
grant execute on function public.translate_today() to authenticated;
