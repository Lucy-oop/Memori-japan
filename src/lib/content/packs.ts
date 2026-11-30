// Browser content loader. Same API as the server's src/content loader, but
// the decks arrive as versioned JSON packs (scripts/build-packs.mts) and live
// in IndexedDB, so they load instantly and offline after the first visit.
//
//   first use of a level → manifest → /packs/<level>.<hash>.json → IndexedDB
//   every later use      → IndexedDB at once; the manifest is checked in the
//                          background and a changed pack replaces the copy.
// Levels download only when a screen asks for them (lowest first as learners progress).
import { PACK_SCHEMA, type LevelPack, type PackManifest } from "@/content/assemble";
import type { LevelContent } from "@/content/types";
import { idbGet, idbSet } from "@/lib/idb";
import type { JlptLevel } from "@/lib/profile";

type Cached = { hash: string; pack: LevelPack };

const memory = new Map<JlptLevel, Promise<LevelPack>>();
let manifestPromise: Promise<PackManifest | null> | null = null;

/** The manifest, fetched at most once per page load (null when offline). */
function manifest(): Promise<PackManifest | null> {
  manifestPromise ??= fetch("/packs/manifest.json", { cache: "no-cache" })
    .then((r) => (r.ok ? (r.json() as Promise<PackManifest>) : null))
    .catch(() => null)
    .then((m) => {
      if (!m) manifestPromise = null; // retry next time
      return m;
    });
  return manifestPromise;
}

async function download(level: JlptLevel, entry: { file: string; hash: string }): Promise<LevelPack> {
  // Files are content-hashed, so the HTTP cache may keep them forever.
  const res = await fetch(`/packs/${entry.file}`);
  if (!res.ok) throw new Error(`pack ${entry.file}: ${res.status}`);
  const pack = (await res.json()) as LevelPack;
  if (pack.schema !== PACK_SCHEMA) throw new Error(`pack ${entry.file}: schema ${pack.schema}`);
  await idbSet("packs", level, { hash: entry.hash, pack } satisfies Cached).catch(() => undefined);
  return pack;
}

const empty = (level: JlptLevel): LevelPack => ({ schema: PACK_SCHEMA, content: { level, kanji: [], goi: [], grammar: [] }, furigana: {} });

async function refresh(level: JlptLevel, hash: string) {
  const entry = (await manifest())?.levels[level];
  if (!entry || entry.hash === hash) return;
  const pack = await download(level, entry).catch(() => null);
  if (pack) memory.set(level, Promise.resolve(pack));
}

export function loadPack(level: JlptLevel): Promise<LevelPack> {
  const known = memory.get(level);
  if (known) return known;
  const p = (async () => {
    const cached = await idbGet<Cached>("packs", level).catch(() => undefined);
    if (cached?.pack.schema === PACK_SCHEMA) {
      void refresh(level, cached.hash);
      return cached.pack;
    }
    const m = await manifest();
    if (!m) throw new Error("offline");
    const entry = m.levels[level];
    return entry ? download(level, entry) : empty(level);
  })().catch(() => {
    // Offline before this level was ever downloaded: show it empty, retry next time.
    memory.delete(level);
    return empty(level);
  });
  memory.set(level, p);
  return p;
}

/** One level's content (empty for levels without a pack). */
export async function loadLevel(level: JlptLevel): Promise<LevelContent> {
  return (await loadPack(level)).content;
}

/** Grammar furigana markup for a level. */
export async function loadFurigana(level: JlptLevel): Promise<Record<string, string>> {
  return (await loadPack(level)).furigana;
}
