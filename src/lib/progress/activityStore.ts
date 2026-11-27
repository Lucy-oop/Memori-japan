"use client";

// Which local days the learner studied (any track), for the week strip and
// streak. Read-only over the existing logs: demo localStorage, or Supabase
// review_logs + grammar_attempts. Falls back to the last cached result offline.

import { toDays } from "@/lib/activity";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";

const LOOKBACK_DAYS = 120;
const CACHE_KEY = "memori-activity-cache-v1";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export async function loadActiveDays(mode: "demo" | "supabase"): Promise<Set<string>> {
  if (mode === "demo") {
    const progress = readJson<Record<string, { log?: { reviewedAt: string }[] }>>("memori-progress-v1", {});
    const grammar = readJson<{ log?: { answeredAt: string }[] }>("memori-grammar-v1", {});
    return toDays([
      ...Object.values(progress).flatMap((t) => (t.log ?? []).map((l) => l.reviewedAt)),
      ...(grammar.log ?? []).map((l) => l.answeredAt),
    ]);
  }

  const since = new Date(Date.now() - LOOKBACK_DAYS * 86_400_000).toISOString();
  try {
    const sb = getSupabaseBrowserClient();
    const [reviews, answers] = await Promise.all([
      sb.from("review_logs").select("reviewed_at").gte("reviewed_at", since),
      sb.from("grammar_attempts").select("answered_at").gte("answered_at", since),
    ]);
    if (reviews.error) throw reviews.error;
    const days = toDays([
      ...(reviews.data as { reviewed_at: string }[]).map((r) => r.reviewed_at),
      // grammar_attempts may not exist yet on an older database: ignore its error.
      ...((answers.error ? [] : answers.data) as { answered_at: string }[]).map((r) => r.answered_at),
    ]);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify([...days]));
    } catch {
      // Not cached; fine.
    }
    return days;
  } catch {
    return new Set(readJson<string[]>(CACHE_KEY, []));
  }
}
