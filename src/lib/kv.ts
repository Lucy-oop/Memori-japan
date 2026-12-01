// Offline copies (last known progress, archive list, saved words) in IndexedDB,
// not localStorage: no 5 MB ceiling and no main-thread JSON blocking on big
// snapshots. Values saved under the same key in localStorage before D2 move
// over on first read. Falls back to localStorage when IndexedDB is unavailable.
import { idbGet, idbSet } from "@/lib/idb";

export async function kvGet<T>(key: string, fallback: T): Promise<T> {
  try {
    const v = await idbGet<T>("kv", key);
    if (v !== undefined) return v;
  } catch {
    return readLocal(key, fallback, false);
  }
  return readLocal(key, fallback, true);
}

export async function kvSet(key: string, value: unknown): Promise<void> {
  try {
    await idbSet("kv", key, value);
  } catch {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Not kept; the next online load refills it.
    }
  }
}

function readLocal<T>(key: string, fallback: T, migrate: boolean): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const v = JSON.parse(raw) as T;
    if (migrate) {
      void kvSet(key, v).then(() => localStorage.removeItem(key));
    }
    return v;
  } catch {
    return fallback;
  }
}
