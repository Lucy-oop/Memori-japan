// Minimal IndexedDB access for the browser: one database, three stores.
//   packs  — content packs by level           (out-of-line keys)
//   kv     — offline copies of progress etc.  (out-of-line keys)
//   outbox — writes waiting for Supabase       (auto-increment `seq`, in order)
// Every call rejects when IndexedDB is unavailable (SSR, some private modes);
// callers fall back to the network or localStorage.

const DB_NAME = "memori";
const DB_VERSION = 1;
export type StoreName = "packs" | "kv" | "outbox";

let dbPromise: Promise<IDBDatabase> | null = null;

export function openDb(): Promise<IDBDatabase> {
  dbPromise ??= new Promise<IDBDatabase>((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new Error("IndexedDB unavailable"));
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("packs")) db.createObjectStore("packs");
      if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
      if (!db.objectStoreNames.contains("outbox")) db.createObjectStore("outbox", { keyPath: "seq", autoIncrement: true });
    };
    req.onsuccess = () => {
      const db = req.result;
      // Another tab is upgrading: step aside and reopen on next use.
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };
    req.onerror = () => reject(req.error);
  });
  dbPromise.catch(() => {
    dbPromise = null;
  });
  return dbPromise;
}

function result<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function store(name: StoreName, mode: IDBTransactionMode) {
  return (await openDb()).transaction(name, mode).objectStore(name);
}

export async function idbGet<T>(name: StoreName, key: IDBValidKey): Promise<T | undefined> {
  return (await result((await store(name, "readonly")).get(key))) as T | undefined;
}

export async function idbSet(name: StoreName, key: IDBValidKey, value: unknown): Promise<void> {
  await result((await store(name, "readwrite")).put(value, key));
}

/** Add to an auto-increment store (the outbox); resolves with the new key. */
export async function idbAdd(name: StoreName, value: unknown): Promise<IDBValidKey> {
  return result((await store(name, "readwrite")).add(value));
}

export async function idbDelete(name: StoreName, key: IDBValidKey): Promise<void> {
  await result((await store(name, "readwrite")).delete(key));
}

export async function idbClear(name: StoreName): Promise<void> {
  await result((await store(name, "readwrite")).clear());
}

export async function idbAll<T>(name: StoreName): Promise<T[]> {
  return (await result((await store(name, "readonly")).getAll())) as T[];
}

/** The entry with the lowest key, or undefined when the store is empty. */
export async function idbFirst<T>(name: StoreName): Promise<T | undefined> {
  const cursor = await result((await store(name, "readonly")).openCursor());
  return cursor ? (cursor.value as T) : undefined;
}

export async function idbCount(name: StoreName): Promise<number> {
  return result((await store(name, "readonly")).count());
}

/** Tests only: forget the open connection (fake-indexeddb is reset between tests). */
export function resetDbForTests() {
  dbPromise = null;
}
