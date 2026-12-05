"use client";

// Where review progress lives.
// - demo: this browser's localStorage only.
// - supabase: the card_states / review_logs tables (RLS). Failed writes go to a
//   local queue that is re-sent on the next load and when the device comes
//   back online; client_id makes re-sends safe. The last snapshot is cached
//   so a session can still start offline.

import type { StoredCard } from "@/lib/srs/scheduler";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import { kvGet, kvSet } from "@/lib/kv";
import { createOutbox, flushOutbox } from "./outbox";
import type { ProgressSnapshot, Track } from "./types";

export type { ProgressSnapshot, Track };

export type ReviewRecord = {
  track: Track;
  cardId: string;
  card: StoredCard;
  rating: number;
  stateBefore: number;
  dueBefore: string;
  reviewedAt: string;
  durationMs: number;
  clientId: string;
  /**
   * Day 7 test: only the card's Mistakes state changed. Saves card_states but
   * writes no review log (FSRS and "reviewed today" stay untouched).
   */
  checkOnly?: boolean;
};

export interface ProgressStore {
  load(track: Track): Promise<ProgressSnapshot>;
  save(record: ReviewRecord): Promise<void>;
}

type LogEntry = { cardId: string; reviewedAt: string; stateBefore: number; rating?: number; durationMs?: number };

function startOfToday(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function summarizeLog(log: LogEntry[]): Pick<ProgressSnapshot, "introducedToday" | "reviewedToday"> {
  const since = startOfToday().toISOString();
  const today = log.filter((l) => l.reviewedAt >= since);
  return {
    introducedToday: [...new Set(today.filter((l) => l.stateBefore === 0).map((l) => l.cardId))],
    reviewedToday: [...new Set(today.map((l) => l.cardId))],
  };
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: progress for this review stays in memory only.
  }
}

// ----------------------------------------------------------------- Demo ---

const DEMO_KEY = "memori-progress-v1";
const MAX_LOG = 3000;

type DemoData = Partial<Record<Track, { states: Record<string, StoredCard>; log: LogEntry[] }>>;

const demoStore: ProgressStore = {
  async load(track) {
    const data = readJson<DemoData>(DEMO_KEY, {})[track] ?? { states: {}, log: [] };
    // Cards rated before lastRating existed: take it from the review log.
    const states = { ...data.states };
    for (const l of data.log)
      if (l.rating && states[l.cardId] && !data.states[l.cardId].lastRating) states[l.cardId] = { ...states[l.cardId], lastRating: l.rating as 1 | 2 | 3 | 4 };
    return { states, ...summarizeLog(data.log) };
  },
  async save(r) {
    const all = readJson<DemoData>(DEMO_KEY, {});
    const data = all[r.track] ?? { states: {}, log: [] };
    data.states[r.cardId] = r.card;
    if (!r.checkOnly)
      data.log = [...data.log, { cardId: r.cardId, reviewedAt: r.reviewedAt, stateBefore: r.stateBefore, rating: r.rating, durationMs: Math.round(r.durationMs) }].slice(-MAX_LOG);
    all[r.track] = data;
    writeJson(DEMO_KEY, all);
  },
};

// ------------------------------------------------------------- Supabase ---

const QUEUE_KEY = "memori-sync-queue-v1";
const cacheKey = (track: Track) => `memori-progress-cache-v1:${track}`;

type CardRow = {
  card_id: string;
  state: number;
  schedule_status: string;
  due_at: string;
  last_review_at: string | null;
  stability: number;
  stability_fast: number;
  difficulty: number;
  scheduled_days: number;
  learning_step: number;
  reps: number;
  lapses: number;
  in_mistakes: boolean | null;
  mistake_streak: number | null;
  misses: number | null;
  last_step_on: string | null;
  /** Absent until the 20261205 migration has run. */
  last_rating?: number | null;
};

function fromRow(r: CardRow): StoredCard {
  return {
    cardId: r.card_id,
    state: r.state as StoredCard["state"],
    scheduleStatus: r.schedule_status,
    dueAt: new Date(r.due_at).toISOString(),
    lastReviewAt: r.last_review_at ? new Date(r.last_review_at).toISOString() : null,
    stability: r.stability,
    stabilityFast: r.stability_fast,
    difficulty: r.difficulty,
    scheduledDays: r.scheduled_days,
    learningStep: r.learning_step,
    reps: r.reps,
    lapses: r.lapses,
    mistake: {
      inMistakes: r.in_mistakes ?? false,
      streak: r.mistake_streak ?? 0,
      misses: r.misses ?? 0,
      lastStepOn: r.last_step_on,
    },
    ...(r.last_rating ? { lastRating: r.last_rating as 1 | 2 | 3 | 4 } : {}),
  };
}

function toRow(track: Track, c: StoredCard) {
  return {
    track,
    card_id: c.cardId,
    state: c.state,
    schedule_status: c.scheduleStatus,
    due_at: c.dueAt,
    last_review_at: c.lastReviewAt,
    stability: c.stability,
    stability_fast: c.stabilityFast,
    difficulty: c.difficulty,
    scheduled_days: c.scheduledDays,
    learning_step: c.learningStep,
    reps: c.reps,
    lapses: c.lapses,
    in_mistakes: c.mistake?.inMistakes ?? false,
    mistake_streak: c.mistake?.streak ?? 0,
    misses: c.mistake?.misses ?? 0,
    last_step_on: c.mistake?.lastStepOn ?? null,
    ...(c.lastRating && hasLastRating ? { last_rating: c.lastRating } : {}),
  };
}

// Until the last_rating migration has run, the column is missing: drop it and
// keep syncing everything else (the rating is still kept in the local copy).
let hasLastRating = true;
const missingLastRating = (e: { message?: string; code?: string }) => /last_rating/.test(e.message ?? "") || e.code === "PGRST204";

async function send(r: ReviewRecord) {
  const sb = getSupabaseBrowserClient();
  let state = await sb.from("card_states").upsert(toRow(r.track, r.card), { onConflict: "user_id,track,card_id" });
  if (state.error && hasLastRating && missingLastRating(state.error)) {
    hasLastRating = false;
    state = await sb.from("card_states").upsert(toRow(r.track, r.card), { onConflict: "user_id,track,card_id" });
  }
  if (state.error) throw state.error;
  if (r.checkOnly) return;
  const log = await sb.from("review_logs").upsert(
    {
      track: r.track,
      card_id: r.cardId,
      rating: r.rating,
      state_before: r.stateBefore,
      due_before: r.dueBefore,
      reviewed_at: r.reviewedAt,
      duration_ms: Math.max(0, Math.round(r.durationMs)),
      client_id: r.clientId,
    },
    { onConflict: "client_id", ignoreDuplicates: true },
  );
  if (log.error) throw log.error;
}

const outbox = createOutbox<ReviewRecord>(QUEUE_KEY, send);

/** Send queued writes in order; stops at the first failure (kept for later). */
export function flushSyncQueue(): Promise<void> {
  return flushOutbox();
}

async function applyPending(track: Track, snap: ProgressSnapshot): Promise<ProgressSnapshot> {
  const pending = (await outbox.pending()).filter((r) => r.track === track);
  if (pending.length === 0) return snap;
  const states = { ...snap.states };
  for (const r of pending) states[r.cardId] = r.card;
  const extra = summarizeLog(pending.filter((r) => !r.checkOnly).map((r) => ({ cardId: r.cardId, reviewedAt: r.reviewedAt, stateBefore: r.stateBefore })));
  return {
    states,
    introducedToday: [...new Set([...snap.introducedToday, ...extra.introducedToday])],
    reviewedToday: [...new Set([...snap.reviewedToday, ...extra.reviewedToday])],
  };
}

const supabaseStore: ProgressStore = {
  async load(track) {
    await flushSyncQueue();
    const sb = getSupabaseBrowserClient();
    try {
      const [states, logs] = await Promise.all([
        sb.from("card_states").select("*").eq("track", track),
        sb.from("review_logs").select("card_id, reviewed_at, state_before").eq("track", track).gte("reviewed_at", startOfToday().toISOString()),
      ]);
      if (states.error) throw states.error;
      if (logs.error) throw logs.error;
      const snap: ProgressSnapshot = {
        states: Object.fromEntries((states.data as CardRow[]).map((r) => [r.card_id, fromRow(r)])),
        ...summarizeLog(
          (logs.data as { card_id: string; reviewed_at: string; state_before: number }[]).map((l) => ({
            cardId: l.card_id,
            reviewedAt: new Date(l.reviewed_at).toISOString(),
            stateBefore: l.state_before,
          })),
        ),
      };
      await kvSet(cacheKey(track), snap);
      return applyPending(track, snap);
    } catch {
      // Offline or tables missing: last known snapshot plus anything queued.
      return applyPending(track, await kvGet<ProgressSnapshot>(cacheKey(track), { states: {}, introducedToday: [], reviewedToday: [] }));
    }
  },
  // Optimistic: queue it and return; the card advances without waiting on Supabase.
  async save(r) {
    await outbox.push(r);
  },
};

export function getProgressStore(mode: "demo" | "supabase"): ProgressStore {
  return mode === "demo" ? demoStore : supabaseStore;
}

export function newClientId(): string {
  return crypto.randomUUID();
}
