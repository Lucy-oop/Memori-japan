"use client";

// Words saved from the Study Lens. A saved built-in word pins that card into
// reviews; a personal word becomes a Goi card of its own ("u-<uuid>").
// - demo: this browser's localStorage.
// - supabase: the my_words table (RLS). Saving needs a connection; the page
//   says so if it fails.

import type { GoiCard, LevelContent, PartOfSpeech } from "@/content/types";
import type { JlptLevel } from "@/lib/profile";
import { kvGet, kvSet } from "@/lib/kv";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";

export type MyWord = {
  cardId: string;
  track: "goi" | "kanji";
  builtin: boolean;
  word: string;
  reading: string;
  pos: PartOfSpeech;
  meaningMy: string;
  meaningEn: string;
  exampleJa: string;
  exampleMy: string;
  exampleEn: string;
  createdAt: string;
};

export interface MyWordsStore {
  list(): Promise<MyWord[]>;
  save(word: MyWord): Promise<void>;
  /** Unsave. A personal word's review history goes with it; a built-in card already studied stays in rotation. */
  remove(word: Pick<MyWord, "cardId" | "track" | "builtin">): Promise<void>;
}

export function newPersonalId(): string {
  return `u-${crypto.randomUUID()}`;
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

// ----------------------------------------------------------------- Demo ---

const DEMO_KEY = "memori-my-words-v1";
const DEMO_PROGRESS_KEY = "memori-progress-v1";

const demoStore: MyWordsStore = {
  async list() {
    return readJson<MyWord[]>(DEMO_KEY, []);
  },
  async save(word) {
    const all = readJson<MyWord[]>(DEMO_KEY, []).filter((w) => w.cardId !== word.cardId);
    writeJson(DEMO_KEY, [word, ...all]);
  },
  async remove({ cardId, builtin }) {
    writeJson(DEMO_KEY, readJson<MyWord[]>(DEMO_KEY, []).filter((w) => w.cardId !== cardId));
    if (!builtin) {
      const progress = readJson<Record<string, { states: Record<string, unknown>; log: { cardId: string }[] }>>(DEMO_PROGRESS_KEY, {});
      if (progress.goi) {
        delete progress.goi.states[cardId];
        progress.goi.log = progress.goi.log.filter((l) => l.cardId !== cardId);
        writeJson(DEMO_PROGRESS_KEY, progress);
      }
    }
  },
};

// ------------------------------------------------------------- Supabase ---

const CACHE_KEY = "memori-my-words-cache-v1";

type Row = {
  card_id: string;
  track: "goi" | "kanji";
  builtin: boolean;
  word: string;
  reading: string;
  pos: string;
  meaning_my: string;
  meaning_en: string;
  example_ja: string;
  example_my: string;
  example_en: string;
  created_at: string;
};

const fromRow = (r: Row): MyWord => ({
  cardId: r.card_id,
  track: r.track,
  builtin: r.builtin,
  word: r.word,
  reading: r.reading,
  pos: r.pos as PartOfSpeech,
  meaningMy: r.meaning_my,
  meaningEn: r.meaning_en,
  exampleJa: r.example_ja,
  exampleMy: r.example_my,
  exampleEn: r.example_en,
  createdAt: r.created_at,
});

const supabaseStore: MyWordsStore = {
  async list() {
    try {
      const res = await getSupabaseBrowserClient().from("my_words").select("*").order("created_at", { ascending: false });
      if (res.error) throw res.error;
      const words = (res.data as Row[]).map(fromRow);
      await kvSet(CACHE_KEY, words);
      return words;
    } catch {
      // Offline: the last saved list, so saved words still show up for review.
      return kvGet<MyWord[]>(CACHE_KEY, []);
    }
  },
  async save(w) {
    const res = await getSupabaseBrowserClient().from("my_words").upsert(
      {
        card_id: w.cardId,
        track: w.track,
        builtin: w.builtin,
        word: w.word,
        reading: w.reading,
        pos: w.pos,
        meaning_my: w.meaningMy,
        meaning_en: w.meaningEn,
        example_ja: w.exampleJa,
        example_my: w.exampleMy,
        example_en: w.exampleEn,
      },
      { onConflict: "user_id,card_id" },
    );
    if (res.error) throw res.error;
    await kvSet(CACHE_KEY, [w, ...(await kvGet<MyWord[]>(CACHE_KEY, [])).filter((x) => x.cardId !== w.cardId)]);
  },
  async remove({ cardId, builtin }) {
    const sb = getSupabaseBrowserClient();
    const res = await sb.from("my_words").delete().eq("card_id", cardId);
    if (res.error) throw res.error;
    if (!builtin) await sb.from("card_states").delete().eq("track", "goi").eq("card_id", cardId);
    await kvSet(CACHE_KEY, (await kvGet<MyWord[]>(CACHE_KEY, [])).filter((x) => x.cardId !== cardId));
  },
};

export function getMyWordsStore(mode: "demo" | "supabase"): MyWordsStore {
  return mode === "demo" ? demoStore : supabaseStore;
}

/** A personal word as a Goi card (no lesson: week/day 0). */
export function toGoiCard(w: MyWord, level: JlptLevel): GoiCard {
  return {
    id: w.cardId,
    level,
    week: 0,
    day: 0,
    kana: w.reading,
    kanji: w.word !== w.reading ? w.word : null,
    pos: w.pos,
    meaningMy: w.meaningMy,
    meaningEn: w.meaningEn,
    example: { ja: w.exampleJa, reading: "", en: w.exampleEn, my: w.exampleMy },
  };
}

/**
 * Saved words for study sessions: personal Goi cards as a pseudo level, and
 * the ids pinned per track (built-in or personal).
 */
export async function loadMyWords(mode: "demo" | "supabase", level: JlptLevel) {
  const words = await getMyWordsStore(mode).list();
  const personal: LevelContent = { level, kanji: [], goi: words.filter((w) => !w.builtin).map((w) => toGoiCard(w, level)), grammar: [] };
  return {
    personal,
    pinned: {
      goi: words.filter((w) => w.track === "goi").map((w) => w.cardId),
      kanji: words.filter((w) => w.track === "kanji").map((w) => w.cardId),
    },
  };
}
