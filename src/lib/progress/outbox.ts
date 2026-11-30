/**
 * A localStorage write-ahead queue for Supabase writes. Every UI action
 * enqueues and returns at once (the screen never waits on the network);
 * one background flush sends items in order and drops each only after the
 * server accepts it. Offline or on error the rest wait for the next flush
 * (the next load, the next save, or the browser's "online" event).
 */
export type Outbox<T> = {
  /** Queue an item and start a background flush. Never waits on the network. */
  push(item: T): void;
  /** Send everything queued, in order. Resolves when done or stuck (offline). */
  flush(): Promise<void>;
  /** Items not yet accepted by the server, oldest first. */
  pending(): T[];
};

function read<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    const v: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(v) ? (v as T[]) : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, items: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Storage full or blocked: the item is lost on reload, but this session keeps going.
  }
}

export function createOutbox<T>(key: string, send: (item: T) => Promise<void>): Outbox<T> {
  let flushing: Promise<void> | null = null;

  const flush = () => {
    flushing ??= (async () => {
      try {
        // Re-read every pass: items pushed mid-flush are sent in the same run.
        // Only this loop removes items, and only from the front, so the head is
        // still the item just sent when it is dropped.
        for (let queue = read<T>(key); queue.length > 0; queue = read<T>(key)) {
          await send(queue[0]);
          write(key, read<T>(key).slice(1));
        }
      } catch {
        // Offline or refused: keep the rest for later.
      } finally {
        flushing = null;
      }
    })();
    return flushing;
  };

  if (typeof window !== "undefined") window.addEventListener("online", () => void flush());

  return {
    push(item) {
      write(key, [...read<T>(key), item]);
      void flush();
    },
    flush,
    pending: () => read<T>(key),
  };
}
