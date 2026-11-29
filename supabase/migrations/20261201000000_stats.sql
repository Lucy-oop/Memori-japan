-- Memori: /stats.
--
-- 1. profiles.exam_session — which JLPT sitting the learner is aiming for:
--    'YYYY-07' / 'YYYY-12' (first Sunday of July / December), 'none' to hide
--    the countdown, or null = the app picks the next sitting at least 30 days
--    away. Written through the existing "update own" policy on profiles.
--
-- 2. activity_by_day(p_tz, p_days) — per local day and track: answers, right
--    answers, new items and study seconds (each answer counts at most 60 s),
--    so Stats doesn't download every log row. SECURITY INVOKER: it reads
--    review_logs / grammar_attempts / week_tests through their RLS, and also
--    filters on auth.uid() explicitly.

alter table public.profiles
  add column if not exists exam_session text
  check (exam_session is null or exam_session = 'none' or exam_session ~ '^[0-9]{4}-(07|12)$');

create or replace function public.activity_by_day(p_tz text default 'UTC', p_days integer default 400)
returns table (day date, track text, answers integer, correct integer, new_items integer, seconds integer)
language sql
stable
security invoker
set search_path = ''
as $$
  with params as (
    select
      case when exists (select 1 from pg_catalog.pg_timezone_names z where z.name = p_tz) then p_tz else 'UTC' end as tz,
      now() - make_interval(days => least(greatest(coalesce(p_days, 400), 1), 400)) as since,
      (select auth.uid()) as uid
  )
  select (r.reviewed_at at time zone p.tz)::date,
         r.track::text,
         count(*)::integer,
         (count(*) filter (where r.rating > 1))::integer,
         (count(*) filter (where r.state_before = 0))::integer,
         (coalesce(sum(least(coalesce(r.duration_ms, 0), 60000)), 0) / 1000)::integer
  from public.review_logs r, params p
  where r.user_id = p.uid and r.reviewed_at >= p.since
  group by 1, 2
  union all
  select (g.answered_at at time zone p.tz)::date,
         'grammar',
         count(*)::integer,
         (count(*) filter (where g.result = 'right'))::integer,
         0,
         (coalesce(sum(least(coalesce(g.duration_ms, 0), 60000)), 0) / 1000)::integer
  from public.grammar_attempts g, params p
  where g.user_id = p.uid and g.answered_at >= p.since
  group by 1
  union all
  select (w.taken_at at time zone p.tz)::date,
         'test',
         count(*)::integer,
         sum(w.kanji_right + w.goi_right + w.grammar_right)::integer,
         0,
         0
  from public.week_tests w, params p
  where w.user_id = p.uid and w.taken_at >= p.since
  group by 1;
$$;

revoke all on function public.activity_by_day(text, integer) from public, anon;
grant execute on function public.activity_by_day(text, integer) to authenticated;
