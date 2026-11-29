// Study Lens (/translate): the result shape shared by the API route and the
// page, plus pure helpers (validation, JST reset time, Zawgyi detection).

import type { PartOfSpeech } from "@/content/types";

export const POS_VALUES: PartOfSpeech[] = [
  "noun", "verb", "suru-verb", "i-adjective", "na-adjective", "adverb", "expression", "conjunction", "counter",
];
export const JLPT_TAGS = ["N5", "N4", "N3", "N2", "N1", "none"] as const;
export type JlptTag = (typeof JLPT_TAGS)[number];

export type VocabItem = {
  /** Written form as it appears (kanji if usually written with kanji). */
  word: string;
  /** Kana reading of `word`. */
  reading: string;
  pos: PartOfSpeech;
  jlpt: JlptTag;
  meaningMy: string;
  meaningEn: string;
  /** A short sentence using the word (from the text where possible). */
  exampleJa: string;
  exampleMy: string;
  exampleEn: string;
};

export type GrammarItem = {
  pattern: string;
  /** Exact name from Memori's built-in pattern list, or "" if not in it. */
  knownPattern: string;
  meaningMy: string;
  meaningEn: string;
};

export type TranslateResult = {
  sourceLanguage: "ja" | "my" | "en" | "other";
  /** Short note for the learner (e.g. "No text found in the image"), or "". */
  notice: string;
  /** The Japanese text (original, or the translation into Japanese). */
  japanese: string;
  /** `japanese` split for furigana; reading is "" where no kanji. */
  segments: { text: string; reading: string }[];
  burmese: string;
  english: string;
  vocab: VocabItem[];
  grammar: GrammarItem[];
};

export type TranslateInput =
  | { mode: "text"; text: string; zawgyi?: boolean }
  | { mode: "image"; image: { data: string; mediaType: "image/jpeg" | "image/png" | "image/webp" } };

/** GET /api/translate and the quota part of every POST response. */
export type QuotaInfo = {
  live: boolean;
  sample: boolean;
  limit: number;
  remaining: number;
  resetsAt: string;
  /** "client": read photos in the browser (OCR) and send text; "server": send the photo. */
  ocr?: "client" | "server";
};

export const MAX_TEXT = 1500;
/** Base64 length cap (~1.9 MB binary). The client sends ~150–300 KB. */
export const MAX_IMAGE_B64 = 2_600_000;

/** Next 00:00 in Japan (UTC+9, no DST), as a Date. */
export function nextJstMidnight(now: Date): Date {
  const JST = 9 * 3600_000;
  const DAY = 86_400_000;
  const jstNow = now.getTime() + JST;
  return new Date(Math.floor(jstNow / DAY) * DAY + DAY - JST);
}

/** The Japan calendar day (YYYY-MM-DD) for `now`. */
export function jstDay(now: Date): string {
  return new Date(now.getTime() + 9 * 3600_000).toISOString().slice(0, 10);
}

/**
 * Heuristic Zawgyi detector for Burmese input. Zawgyi stores the vowel sign
 * ေ (U+1031) *before* the consonant and uses U+105A / U+1060–U+1097 for stacked
 * and positional forms, which Unicode Burmese never needs.
 */
export function looksLikeZawgyi(text: string): boolean {
  if (!/[က-႟]/.test(text)) return false;
  if (/[ၚၠ-႗]/.test(text)) return true;
  // ေ at the start of a word followed by a consonant: Zawgyi visual order.
  return /(^|[\s၊။,.!?"'(])ေ[က-အ]/.test(text);
}

const str = (v: unknown) => (typeof v === "string" ? v : null);

/** Checks the model's JSON against the shape the UI needs; null if unusable. */
export function validateResult(raw: unknown): TranslateResult | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const lang = r.sourceLanguage;
  if (lang !== "ja" && lang !== "my" && lang !== "en" && lang !== "other") return null;
  const japanese = str(r.japanese);
  const burmese = str(r.burmese);
  const english = str(r.english);
  if (japanese === null || burmese === null || english === null) return null;

  const segments = Array.isArray(r.segments)
    ? r.segments.flatMap((s) => {
        const o = s as Record<string, unknown>;
        const text = str(o?.text);
        return text ? [{ text, reading: str(o.reading) ?? "" }] : [];
      })
    : [];

  const vocab = Array.isArray(r.vocab)
    ? r.vocab.flatMap((v): VocabItem[] => {
        const o = v as Record<string, unknown>;
        const word = str(o?.word);
        const reading = str(o?.reading);
        const meaningMy = str(o?.meaningMy);
        const meaningEn = str(o?.meaningEn);
        if (!word || !reading || !meaningMy || !meaningEn) return [];
        const pos = POS_VALUES.includes(o.pos as PartOfSpeech) ? (o.pos as PartOfSpeech) : "noun";
        const jlpt = JLPT_TAGS.includes(o.jlpt as JlptTag) ? (o.jlpt as JlptTag) : "none";
        return [{
          word, reading, pos, jlpt, meaningMy, meaningEn,
          exampleJa: str(o.exampleJa) ?? "", exampleMy: str(o.exampleMy) ?? "", exampleEn: str(o.exampleEn) ?? "",
        }];
      })
    : [];

  const grammar = Array.isArray(r.grammar)
    ? r.grammar.flatMap((g): GrammarItem[] => {
        const o = g as Record<string, unknown>;
        const pattern = str(o?.pattern);
        const meaningMy = str(o?.meaningMy);
        const meaningEn = str(o?.meaningEn);
        if (!pattern || !meaningMy || !meaningEn) return [];
        return [{ pattern, knownPattern: str(o.knownPattern) ?? "", meaningMy, meaningEn }];
      })
    : [];

  return {
    sourceLanguage: lang,
    notice: str(r.notice) ?? "",
    japanese,
    segments: segments.length > 0 ? segments : japanese ? [{ text: japanese, reading: "" }] : [],
    burmese,
    english,
    vocab: vocab.slice(0, 12),
    grammar: grammar.slice(0, 6),
  };
}
