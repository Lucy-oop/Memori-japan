"use client";

// "Already know" archive: Goi/Kanji cards taken out of rotation.
// - demo: this browser's localStorage.
// - supabase: archived_cards (RLS). Failed writes are queued and re-sent, so
//   archiving works offline; the last list is cached for offline sessions.

import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { Track } from "./types";

export type Archived = { track: Track; cardId: string; archivedAt: string };

export interface ArchiveStore {
  list(): Promise<Archived[]>;
  archive(track: Track, cardId: string): Promise<void>;
  restore(track: Track, cardId: string): Promise<void>;
}

export const archiveKey = (track: Track, cardId: string) => `${track}:${cardId}`;

/** Fast lookup of archived ids for one track. */
export function archivedIds(list: Archived[], track: Track): Set<string> {
  return new Set(list.filter((a) => a.track === track).map((a) => a.cardId));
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
    // Storage full or blocked.
  }
}

const without = (list: Archived[], track: Track, cardId: string) => list.filter((a) => !(a.track === track && a.cardId === cardId));

// ----------------------------------------------------------------- Demo ---

const DEMO_KEY = "memori-archived-v1";

const demoStore: ArchiveStore = {
  async list() {
    return readJson<Archived[]>(DEMO_KEY, []);
  },
  async archive(track, cardId) {
    writeJson(DEMO_KEY, [{ track, cardId, archivedAt: new Date().toISOString() }, ...without(readJson(DEMO_KEY, []), track, cardId)]);
  },
  async restore(track, cardId) {
    writeJson(DEMO_KEY, without(readJson(DEMO_KEY, []), track, cardId));
  },
};

// ------------------------------------------------------------- Supabase ---

const CACHE_KEY = "memori-archived-cache-v1";
const QUEUE_KEY = "memori-archived-queue-v1";
type Op = { op: "archive" | "restore"; track: Track; cardId: string; at: string };

async function send(op: Op) {
  const sb = getSupabaseBrowserClient();
  const res =
    op.op === "archive"
      ? await sb.from("archived_cards").upsert(
          { track: op.track, card_id: op.cardId, archived_at: op.at },
          { onConflict: "user_id,track,card_id", ignoreDuplicates: true },
        )
      : await sb.from("archived_cards").delete().eq("track", op.track).eq("card_id", op.cardId);
  if (res.error) throw res.error;
}

async function flush() {
  let queue = readJson<Op[]>(QUEUE_KEY, []);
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

if (typeof window !== "undefined") window.addEventListener("online", () => void flush());

/** Cached list with queued-but-unsent changes applied. */
function applyQueue(list: Archived[]): Archived[] {
  let out = list;
  for (const op of readJson<Op[]>(QUEUE_KEY, [])) {
    out = without(out, op.track, op.cardId);
    if (op.op === "archive") out = [{ track: op.track, cardId: op.cardId, archivedAt: op.at }, ...out];
  }
  return out;
}

function enqueue(op: Op) {
  writeJson(QUEUE_KEY, [...readJson<Op[]>(QUEUE_KEY, []), op]);
  writeJson(CACHE_KEY, applyQueue(readJson<Archived[]>(CACHE_KEY, [])));
}

const supabaseStore: ArchiveStore = {
  async list() {
    await flush();
    try {
      const res = await getSupabaseBrowserClient().from("archived_cards").select("track, card_id, archived_at").order("archived_at", { ascending: false });
      if (res.error) throw res.error;
      const list = (res.data as { track: Track; card_id: string; archived_at: string }[]).map((r) => ({
        track: r.track,
        cardId: r.card_id,
        archivedAt: r.archived_at,
      }));
      writeJson(CACHE_KEY, list);
      return applyQueue(list);
    } catch {
      return applyQueue(readJson<Archived[]>(CACHE_KEY, []));
    }
  },
  async archive(track, cardId) {
    enqueue({ op: "archive", track, cardId, at: new Date().toISOString() });
    await flush();
  },
  async restore(track, cardId) {
    enqueue({ op: "restore", track, cardId, at: new Date().toISOString() });
    await flush();
  },
};

export function getArchiveStore(mode: "demo" | "supabase"): ArchiveStore {
  return mode === "demo" ? demoStore : supabaseStore;
}
