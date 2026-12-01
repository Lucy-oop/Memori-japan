/**
 * The sync outbox: one ordered IndexedDB queue for every Supabase write the
 * app makes while studying (reviews, grammar answers, archive changes, weekly
 * test results). A screen pushes and moves on at once; a single background
 * flush sends entries in the order they were made and removes each one only
 * after Supabase accepts it.
 *
 * - Each store gets a named lane via createOutbox(key, send). Order inside a
 *   lane is strict: if an entry fails, the rest of that lane waits for the
 *   next flush, but other lanes keep going (one stuck write never blocks all).
 * - Entries carry their client ids, so re-sending after a half-finished flush is safe.
 * - Flushes run on push, on start, when the browser comes back online and
 *   when the app returns to the foreground (startSync).
 * - The old per-store localStorage queues (same key names) move in on first use.
 * - Without IndexedDB, a localStorage queue stands in with the same behaviour.
 * - Entries are tagged with the learner who made them: on a shared device a
 *   second account never sends (or sees) the first one's unsynced work, which
 *   waits until that learner signs in again.
 */
import { idbAdd, idbAll, idbDelete, openDb } from "@/lib/idb";

export type SyncStatus = { pending: number; syncing: boolean; online: boolean };

export type Outbox<T> = {
  /** Queue an item (a quick local write) and start a background flush. Never waits on the network. */
  push(item: T): Promise<void>;
  /** Send everything that can be sent now. Resolves when done or stuck (offline). */
  flush(): Promise<void>;
  /** This lane's items not yet accepted by Supabase, oldest first. */
  pending(): Promise<T[]>;
};

/** `uid`: who made the write. Only the signed-in learner's entries are sent or shown. */
type Entry = { seq?: number; kind: string; item: unknown; uid?: string | null };

type Backend = {
  all(): Promise<Entry[]>;
  add(entry: Entry): Promise<void>;
  remove(seq: number): Promise<void>;
};

const idbBackend: Backend = {
  all: () => idbAll<Entry>("outbox"), // key (seq) order
  add: async (e) => void (await idbAdd("outbox", e)),
  remove: (seq) => idbDelete("outbox", seq),
};

const FALLBACK_KEY = "memori-outbox-fallback-v1";
function readLs<T>(key: string): T[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? (v as T[]) : [];
  } catch {
    return [];
  }
}
function writeLs(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    // Storage full or blocked: kept in memory for this session only.
  }
}
const lsBackend: Backend = {
  all: async () => readLs<Entry>(FALLBACK_KEY),
  add: async (e) => {
    const all = readLs<Entry>(FALLBACK_KEY);
    writeLs(FALLBACK_KEY, [...all, { ...e, seq: Math.max(0, ...all.map((x) => x.seq ?? 0)) + 1 }]);
  },
  remove: async (seq) => writeLs(FALLBACK_KEY, readLs<Entry>(FALLBACK_KEY).filter((e) => e.seq !== seq)),
};

let backendPromise: Promise<Backend> | null = null;
function backend(): Promise<Backend> {
  backendPromise ??= openDb().then(
    () => idbBackend,
    () => lsBackend,
  );
  return backendPromise;
}

// ------------------------------------------------------------- status ---

const listeners = new Set<(s: SyncStatus) => void>();
let status: SyncStatus = { pending: 0, syncing: false, online: true };

function emit(next: Partial<SyncStatus>) {
  status = { ...status, ...next };
  for (const l of listeners) l(status);
}

let currentUser: string | null = null;

/** The signed-in learner (the app layout sets it); null in demo mode. */
export function setSyncUser(id: string | null) {
  currentUser = id;
}

const mine = (e: Entry) => !e.uid || e.uid === currentUser;

async function recount() {
  emit({ pending: (await (await backend()).all()).filter(mine).length });
}

const isOnline = () => typeof navigator === "undefined" || navigator.onLine !== false;

/** Current status plus updates; returns the unsubscribe function. */
export function subscribeSync(listener: (s: SyncStatus) => void): () => void {
  listeners.add(listener);
  listener(status);
  return () => listeners.delete(listener);
}

// -------------------------------------------------------------- lanes ---

const senders = new Map<string, (item: unknown) => Promise<void>>();
const migrations: Promise<void>[] = [];
let flushing: Promise<void> | null = null;

/** Send what can be sent, in order. One flush at a time; extra calls share it. */
export function flushOutbox(): Promise<void> {
  flushing ??= (async () => {
    const stuck = new Set<string>();
    try {
      await Promise.all(migrations);
      const b = await backend();
      if (!isOnline()) {
        emit({ online: false });
        return;
      }
      emit({ syncing: true, online: true });
      for (;;) {
        // Re-read each pass: entries pushed mid-flush go out in the same run.
        const next = (await b.all()).find((e) => mine(e) && senders.has(e.kind) && !stuck.has(e.kind));
        if (!next) break;
        try {
          await senders.get(next.kind)!(next.item);
          await b.remove(next.seq!);
        } catch {
          stuck.add(next.kind); // offline or refused: this lane waits for the next flush
        }
      }
    } finally {
      flushing = null;
      emit({ syncing: false });
      await recount().catch(() => undefined);
    }
  })();
  return flushing;
}

export function createOutbox<T>(key: string, send: (item: T) => Promise<void>): Outbox<T> {
  senders.set(key, send as (item: unknown) => Promise<void>);

  // Move this lane's pre-IndexedDB queue (a localStorage array under the same key) in, once.
  const migrated =
    typeof window === "undefined"
      ? Promise.resolve()
      : (async () => {
          const legacy = readLs<T>(key);
          if (legacy.length === 0) return;
          const b = await backend();
          if (b === lsBackend) return; // no IndexedDB: leave it where it is
          for (const item of legacy) await b.add({ kind: key, item });
          localStorage.removeItem(key);
        })().catch(() => undefined);
  migrations.push(migrated);

  return {
    async push(item) {
      await migrated;
      await (await backend()).add({ kind: key, item, uid: currentUser });
      emit({ pending: status.pending + 1 });
      void flushOutbox();
    },
    flush: flushOutbox,
    async pending() {
      await migrated;
      return (await (await backend()).all()).filter((e) => e.kind === key && mine(e)).map((e) => e.item as T);
    },
  };
}

let started = false;

/** Call once per page (the app layout does): flush now, and whenever we come back. */
export function startSync() {
  if (started || typeof window === "undefined") return;
  started = true;
  const kick = () => {
    emit({ online: isOnline() });
    void flushOutbox();
  };
  window.addEventListener("online", kick);
  window.addEventListener("offline", () => emit({ online: false }));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") kick();
  });
  kick();
}

/** Tests only. */
export function resetOutboxForTests() {
  backendPromise = null;
  flushing = null;
  senders.clear();
  migrations.length = 0;
  listeners.clear();
  status = { pending: 0, syncing: false, online: true };
  started = false;
  currentUser = null;
}
