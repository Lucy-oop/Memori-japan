"use client";

// Activity for /progress, one row per (local day, track).
// - supabase: the activity_by_day() function (counts in the database, under
//   RLS). If that migration hasn't run yet, the same rows are counted here
//   from review_logs / grammar_attempts / week_tests.
// - demo: counted from this browser's localStorage logs.

import { localDay } from "@/lib/mistakes";
import type { ActivityRow, StatTrack } from "@/lib/stats";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";

const DAYS = 400;
const CAP_MS = 60_000;

type Event = { at: string; track: StatTrack; right: boolean; isNew: boolean; ms: number };

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** Group events into activity rows by local day and track (60 s cap per answer). */
export function aggregate(events: Event[]): ActivityRow[] {
  const map = new Map<string, ActivityRow>();
  for (const e of events) {
    const day = localDay(new Date(e.at));
    const key = `${day}|${e.track}`;
    const r = map.get(key) ?? { day, track: e.track, answers: 0, correct: 0, newItems: 0, seconds: 0 };
    r.answers += 1;
    r.correct += e.right ? 1 : 0;
    r.newItems += e.isNew ? 1 : 0;
    r.seconds += Math.min(Math.max(e.ms, 0), CAP_MS) / 1000;
    map.set(key, r);
  }
  return [...map.values()].map((r) => ({ ...r, seconds: Math.round(r.seconds) }));
}

function demoEvents(): Event[] {
  type Log = { reviewedAt: string; stateBefore: number; rating?: number; durationMs?: number };
  const progress = readJson<Record<string, { log?: Log[] }>>("memori-progress-v1", {});
  const grammar = readJson<{ log?: { answeredAt: string; result: string; durationMs?: number }[] }>("memori-grammar-v1", {});
  const tests = readJson<{ takenAt: string; score: Record<string, { right: number }> }[]>("memori-week-tests-v1", []);
  return [
    ...Object.entries(progress).flatMap(([track, t]) =>
      (t.log ?? []).map((l) => ({ at: l.reviewedAt, track: track as StatTrack, right: (l.rating ?? 3) > 1, isNew: l.stateBefore === 0, ms: l.durationMs ?? 0 })),
    ),
    ...(grammar.log ?? []).map((l) => ({ at: l.answeredAt, track: "grammar" as const, right: l.result === "right", isNew: false, ms: l.durationMs ?? 0 })),
    ...tests.map((t) => ({ at: t.takenAt, track: "test" as const, right: true, isNew: false, ms: 0 })),
  ];
}

async function clientCount(): Promise<ActivityRow[]> {
  const sb = getSupabaseBrowserClient();
  const since = new Date(Date.now() - DAYS * 86_400_000).toISOString();
  const [reviews, answers, tests] = await Promise.all([
    sb.from("review_logs").select("track, rating, state_before, reviewed_at, duration_ms").gte("reviewed_at", since),
    sb.from("grammar_attempts").select("result, answered_at, duration_ms").gte("answered_at", since),
    sb.from("week_tests").select("taken_at").gte("taken_at", since),
  ]);
  if (reviews.error) throw reviews.error;
  type R = { track: StatTrack; rating: number; state_before: number; reviewed_at: string; duration_ms: number | null };
  type G = { result: string; answered_at: string; duration_ms: number | null };
  return aggregate([
    ...(reviews.data as R[]).map((r) => ({ at: r.reviewed_at, track: r.track, right: r.rating > 1, isNew: r.state_before === 0, ms: r.duration_ms ?? 0 })),
    ...((answers.error ? [] : answers.data) as G[]).map((g) => ({ at: g.answered_at, track: "grammar" as const, right: g.result === "right", isNew: false, ms: g.duration_ms ?? 0 })),
    ...((tests.error ? [] : tests.data) as { taken_at: string }[]).map((t) => ({ at: t.taken_at, track: "test" as const, right: true, isNew: false, ms: 0 })),
  ]);
}

const CACHE_KEY = "memori-stats-cache-v1";

export async function loadActivity(mode: "demo" | "supabase"): Promise<ActivityRow[]> {
  if (mode === "demo") return aggregate(demoEvents());
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    const { data, error } = await getSupabaseBrowserClient().rpc("activity_by_day", { p_tz: tz, p_days: DAYS });
    const rows = error
      ? await clientCount()
      : (data as { day: string; track: StatTrack; answers: number; correct: number; new_items: number; seconds: number }[]).map((r) => ({
          day: r.day,
          track: r.track,
          answers: r.answers,
          correct: r.correct,
          newItems: r.new_items,
          seconds: r.seconds,
        }));
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(rows));
    } catch {
      // Not cached; fine.
    }
    return rows;
  } catch {
    return readJson<ActivityRow[]>(CACHE_KEY, []);
  }
}
