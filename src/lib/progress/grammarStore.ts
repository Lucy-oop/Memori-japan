"use client";

// Where grammar answers (MC + 作文) live. Same shape as the review store:
// - demo: this browser's localStorage.
// - supabase: grammar_states + grammar_attempts (RLS). Failed writes are
//   queued locally and re-sent; client_id makes re-sends safe.

import { normalize, type GrammarItemState, type GrammarResult } from "@/lib/grammar/progress";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import { kvGet, kvSet } from "@/lib/kv";
import { createOutbox } from "./outbox";

export type GrammarAttempt = {
  state: GrammarItemState;
  result: GrammarResult;
  /** MC: index of the chosen option. */
  choice: number | null;
  answeredAt: string;
  durationMs: number;
  clientId: string;
};

export type GrammarStates = Record<string, GrammarItemState>;

export interface GrammarStore {
  load(): Promise<GrammarStates>;
  save(attempt: GrammarAttempt): Promise<void>;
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
    // Storage full or blocked: this answer stays in memory only.
  }
}

// ----------------------------------------------------------------- Demo ---

const DEMO_KEY = "memori-grammar-v1";
const MAX_LOG = 2000;

type DemoData = { states: GrammarStates; log: Omit<GrammarAttempt, "state">[] };

const demoStore: GrammarStore = {
  async load() {
    const { states } = readJson<DemoData>(DEMO_KEY, { states: {}, log: [] });
    return Object.fromEntries(Object.entries(states).map(([k, v]) => [k, normalize(v)]));
  },
  async save({ state, ...attempt }) {
    const data = readJson<DemoData>(DEMO_KEY, { states: {}, log: [] });
    data.states[state.itemId] = state;
    data.log = [...data.log, attempt].slice(-MAX_LOG);
    writeJson(DEMO_KEY, data);
  },
};

// ------------------------------------------------------------- Supabase ---

const QUEUE_KEY = "memori-grammar-queue-v1";
const CACHE_KEY = "memori-grammar-cache-v1";

type StateRow = {
  item_id: string;
  kind: GrammarItemState["kind"];
  attempts: number;
  streak: number;
  in_mistakes: boolean;
  last_result: GrammarResult;
  last_answered_at: string;
  misses: number | null;
  last_step_on: string | null;
};

const fromRow = (r: StateRow): GrammarItemState => ({
  itemId: r.item_id,
  kind: r.kind,
  attempts: r.attempts,
  streak: r.streak,
  inMistakes: r.in_mistakes,
  lastResult: r.last_result,
  lastAt: new Date(r.last_answered_at).toISOString(),
  misses: r.misses ?? (r.in_mistakes ? 1 : 0),
  lastStepOn: r.last_step_on,
});

async function send(a: GrammarAttempt) {
  const sb = getSupabaseBrowserClient();
  const s = a.state;
  const state = await sb.from("grammar_states").upsert(
    {
      item_id: s.itemId,
      kind: s.kind,
      attempts: s.attempts,
      streak: s.streak,
      in_mistakes: s.inMistakes,
      last_result: s.lastResult,
      last_answered_at: s.lastAt,
      misses: s.misses,
      last_step_on: s.lastStepOn,
    },
    { onConflict: "user_id,item_id" },
  );
  if (state.error) throw state.error;
  const log = await sb.from("grammar_attempts").upsert(
    {
      item_id: s.itemId,
      kind: s.kind,
      result: a.result,
      choice: a.choice,
      answered_at: a.answeredAt,
      duration_ms: Math.max(0, Math.round(a.durationMs)),
      client_id: a.clientId,
    },
    { onConflict: "client_id", ignoreDuplicates: true },
  );
  if (log.error) throw log.error;
}

const outbox = createOutbox<GrammarAttempt>(QUEUE_KEY, send);
const flush = outbox.flush;

async function withPending(states: GrammarStates): Promise<GrammarStates> {
  const out = { ...states };
  for (const a of await outbox.pending()) out[a.state.itemId] = normalize(a.state);
  return out;
}

const supabaseStore: GrammarStore = {
  async load() {
    await flush();
    try {
      const res = await getSupabaseBrowserClient().from("grammar_states").select("*");
      if (res.error) throw res.error;
      const states = Object.fromEntries((res.data as StateRow[]).map((r) => [r.item_id, fromRow(r)]));
      await kvSet(CACHE_KEY, states);
      return withPending(states);
    } catch {
      const cached = await kvGet<GrammarStates>(CACHE_KEY, {});
      return withPending(Object.fromEntries(Object.entries(cached).map(([k, v]) => [k, normalize(v)])));
    }
  },
  // Optimistic: queue it and return; the next question shows at once.
  async save(a) {
    await outbox.push(a);
  },
};

export function getGrammarStore(mode: "demo" | "supabase"): GrammarStore {
  return mode === "demo" ? demoStore : supabaseStore;
}
