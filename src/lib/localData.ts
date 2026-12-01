// Per-learner data kept on the device, cleared on sign-out so the next person
// on a shared phone never sees it: offline progress copies (IndexedDB kv) and
// the service worker's cached pages. Content packs and app files stay (not
// personal), and so does the outbox: its entries are tagged with their
// learner and sync when that learner signs in again.
import { idbClear } from "@/lib/idb";

const PERSONAL_CACHES = ["pages", "pages-rsc", "pages-rsc-prefetch", "others", "apis", "cross-origin", "next-data"];

export async function clearLocalUserData(): Promise<void> {
  const caches_ = typeof caches === "undefined" ? null : caches;
  await Promise.allSettled([idbClear("kv"), ...(caches_ ? PERSONAL_CACHES.map((n) => caches_.delete(n)) : [])]);
}
