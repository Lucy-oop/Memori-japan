"use client";

// "Already know" archive: Goi/Kanji cards taken out of rotation.
// - demo: this browser's localStorage.
// - supabase: archived_cards (RLS). Failed writes are queued and re-sent, so
//   archiving works offline; the last list is cached for offline sessions.

import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import { kvGet, kvSet } from "@/lib/kv";
import { createOutbox } from "./outbox";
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

const outbox = createOutbox<Op>(QUEUE_KEY, send);
const flush = outbox.flush;

/** Cached list with queued-but-unsent changes applied. */
async function applyQueue(list: Archived[]): Promise<Archived[]> {
  let out = list;
  for (const op of await outbox.pending()) {
    out = without(out, op.track, op.cardId);
    if (op.op === "archive") out = [{ track: op.track, cardId: op.cardId, archivedAt: op.at }, ...out];
  }
  return out;
}

/** Optimistic: the cache reflects the change at once; Supabase catches up in the background. */
async function enqueue(op: Op) {
  await outbox.push(op);
  await kvSet(CACHE_KEY, await applyQueue(await kvGet<Archived[]>(CACHE_KEY, [])));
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
      await kvSet(CACHE_KEY, list);
      return applyQueue(list);
    } catch {
      return applyQueue(await kvGet<Archived[]>(CACHE_KEY, []));
    }
  },
  async archive(track, cardId) {
    await enqueue({ op: "archive", track, cardId, at: new Date().toISOString() });
  },
  async restore(track, cardId) {
    await enqueue({ op: "restore", track, cardId, at: new Date().toISOString() });
  },
};

export function getArchiveStore(mode: "demo" | "supabase"): ArchiveStore {
  return mode === "demo" ? demoStore : supabaseStore;
}
