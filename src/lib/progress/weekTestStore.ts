"use client";

// Day 7 test results.
// - demo: this browser's localStorage.
// - supabase: week_tests (RLS, insert/select own). A failed insert is queued
//   locally and re-sent on the next load; client_id makes re-sends safe.
//
// recordAnswers() also updates Mistakes, using the shared rule, without
// touching FSRS: Kanji/Goi via a checkOnly card save, grammar via an attempt.

import { applyResult } from "@/lib/grammar/progress";
import { applyMistake } from "@/lib/mistakes";
import type { JlptLevel } from "@/lib/profile";
import { blankCard } from "@/lib/srs/scheduler";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { TestQuestion, TestScore } from "@/lib/weekTest";
import { getGrammarStore } from "./grammarStore";
import { getProgressStore, newClientId } from "./store";

export type WeekTestResult = {
  level: JlptLevel;
  week: number;
  score: TestScore;
  /** Paper question ids answered wrong. */
  missed: string[];
  takenAt: string;
  clientId: string;
};

export interface WeekTestStore {
  list(level: JlptLevel): Promise<WeekTestResult[]>;
  save(r: WeekTestResult): Promise<void>;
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
    // Storage full or blocked: this result stays in memory only.
  }
}

const DEMO_KEY = "memori-week-tests-v1";
const QUEUE_KEY = "memori-week-tests-queue-v1";
const MAX_KEEP = 200;

const demoStore: WeekTestStore = {
  async list(level) {
    return readJson<WeekTestResult[]>(DEMO_KEY, []).filter((r) => r.level === level);
  },
  async save(r) {
    writeJson(DEMO_KEY, [...readJson<WeekTestResult[]>(DEMO_KEY, []), r].slice(-MAX_KEEP));
  },
};

type Row = {
  level: JlptLevel;
  week: number;
  kanji_right: number;
  kanji_total: number;
  goi_right: number;
  goi_total: number;
  grammar_right: number;
  grammar_total: number;
  missed: string[];
  taken_at: string;
  client_id: string;
};

const toRow = (r: WeekTestResult): Row => ({
  level: r.level,
  week: r.week,
  kanji_right: r.score.kanji.right,
  kanji_total: r.score.kanji.total,
  goi_right: r.score.goi.right,
  goi_total: r.score.goi.total,
  grammar_right: r.score.grammar.right,
  grammar_total: r.score.grammar.total,
  missed: r.missed,
  taken_at: r.takenAt,
  client_id: r.clientId,
});

const fromRow = (r: Row): WeekTestResult => ({
  level: r.level,
  week: r.week,
  score: {
    kanji: { right: r.kanji_right, total: r.kanji_total },
    goi: { right: r.goi_right, total: r.goi_total },
    grammar: { right: r.grammar_right, total: r.grammar_total },
  },
  missed: r.missed ?? [],
  takenAt: new Date(r.taken_at).toISOString(),
  clientId: r.client_id,
});

async function send(r: WeekTestResult) {
  const { error } = await getSupabaseBrowserClient()
    .from("week_tests")
    .upsert(toRow(r), { onConflict: "client_id", ignoreDuplicates: true });
  if (error) throw error;
}

async function flush() {
  let queue = readJson<WeekTestResult[]>(QUEUE_KEY, []);
  try {
    while (queue.length > 0) {
      await send(queue[0]);
      queue = queue.slice(1);
      writeJson(QUEUE_KEY, queue);
    }
  } catch {
    // Still offline: keep the rest.
  }
}

const supabaseStore: WeekTestStore = {
  async list(level) {
    await flush();
    const pending = readJson<WeekTestResult[]>(QUEUE_KEY, []).filter((r) => r.level === level);
    try {
      const { data, error } = await getSupabaseBrowserClient().from("week_tests").select("*").eq("level", level).order("taken_at");
      if (error) throw error;
      return [...(data as Row[]).map(fromRow), ...pending];
    } catch {
      // Table missing (migration not run) or offline.
      return pending;
    }
  },
  async save(r) {
    try {
      await send(r);
    } catch {
      writeJson(QUEUE_KEY, [...readJson<WeekTestResult[]>(QUEUE_KEY, []), r]);
    }
  },
};

export function getWeekTestStore(mode: "demo" | "supabase"): WeekTestStore {
  return mode === "demo" ? demoStore : supabaseStore;
}

/** Best total per week (for the Study list and Home). */
export function bestByWeek(results: WeekTestResult[]): Map<number, { right: number; total: number }> {
  const best = new Map<number, { right: number; total: number }>();
  for (const r of results) {
    const right = r.score.kanji.right + r.score.goi.right + r.score.grammar.right;
    const total = r.score.kanji.total + r.score.goi.total + r.score.grammar.total;
    const prev = best.get(r.week);
    if (!prev || right / total > prev.right / prev.total) best.set(r.week, { right, total });
  }
  return best;
}

/**
 * Feed the answers into Mistakes. Wrong → in Mistakes (even a card never
 * studied). Right → counts as that day's step only for items already there.
 * FSRS schedules are never changed.
 */
export async function recordAnswers(mode: "demo" | "supabase", questions: TestQuestion[], answers: (number | null)[], at: Date) {
  const progress = getProgressStore(mode);
  const grammar = getGrammarStore(mode);
  const [kanji, goi, gStates] = await Promise.all([progress.load("kanji"), progress.load("goi"), grammar.load()]);
  const snaps = { kanji, goi };

  for (const [i, q] of questions.entries()) {
    const wrong = answers[i] !== q.answer;
    if (q.track === "grammar") {
      const prev = gStates[q.itemId];
      if (!wrong && !prev?.inMistakes) continue;
      const state = applyResult(prev, q.itemId, "mc", wrong ? "wrong" : "right", at);
      gStates[q.itemId] = state;
      await grammar.save({ state, result: wrong ? "wrong" : "right", choice: null, answeredAt: at.toISOString(), durationMs: 0, clientId: newClientId() });
      continue;
    }
    const prev = snaps[q.track].states[q.itemId];
    if (!wrong && !prev?.mistake?.inMistakes) continue;
    const card = prev ? { ...prev } : await blankCard(q.itemId, at);
    card.mistake = applyMistake(prev?.mistake, wrong ? "wrong" : "right", at);
    snaps[q.track].states[q.itemId] = card;
    await progress.save({
      track: q.track,
      cardId: q.itemId,
      card,
      rating: 0,
      stateBefore: card.state,
      dueBefore: card.dueAt,
      reviewedAt: at.toISOString(),
      durationMs: 0,
      clientId: newClientId(),
      checkOnly: true,
    });
  }
}
