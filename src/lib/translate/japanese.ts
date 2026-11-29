// Study Lens (free pipeline): Japanese analysis with kuromojin (IPADIC).
// Furigana segments, and the content words worth turning into chips.
// Runs on the server (the 4.6 MB dictionary never reaches the browser).

import { tokenize, type KuromojiToken } from "kuromojin";
import type { PartOfSpeech } from "@/content/types";

const KANJI = /[一-龯々〆ヶ]/;
const KANJI_RUN = /[一-龯々〆ヶ]+|[^一-龯々〆ヶ]+/g;

export function toHiragana(s: string): string {
  return s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

export type Segment = { text: string; reading: string };

/**
 * One token → furigana pieces: each kanji run gets its part of the reading,
 * okurigana stay plain (止める → 止[と] + める). Falls back to the whole
 * token when the reading can't be aligned.
 */
export function alignReading(surface: string, reading: string): Segment[] {
  if (!KANJI.test(surface)) return [{ text: surface, reading: "" }];
  const hira = toHiragana(reading);
  const runs = surface.match(KANJI_RUN) ?? [surface];
  const pattern = runs.map((r) => (KANJI.test(r) ? "(.+?)" : `(${toHiragana(r).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`)).join("");
  const m = new RegExp(`^${pattern}$`).exec(hira);
  if (!m) return [{ text: surface, reading: hira }];
  return runs.map((r, i) => ({ text: r, reading: KANJI.test(r) ? m[i + 1] : "" }));
}

/**
 * IPADIC readings that are wrong for learners in context: 日本 is にほん in
 * everyday Japanese, and 間 after a verb/adjective (いる間に) is あいだ.
 */
export function fixReadings(tokens: readonly KuromojiToken[]): KuromojiToken[] {
  return tokens.map((t, i) => {
    if (t.surface_form === "日本" && t.reading === "ニッポン") return { ...t, reading: "ニホン", pronunciation: "ニホン" };
    const prev = tokens[i - 1];
    if (t.surface_form === "間" && prev && (prev.pos === "動詞" || prev.pos === "形容詞" || prev.pos === "助動詞" || prev.surface_form === "の"))
      return { ...t, reading: "アイダ", pronunciation: "アイダ" };
    return t;
  });
}

/** Furigana segments for a whole text; plain pieces are merged. */
export function segmentsFor(raw: readonly KuromojiToken[]): Segment[] {
  const tokens = fixReadings(raw);
  const out: Segment[] = [];
  for (const t of tokens) {
    const pieces = t.reading && t.reading !== "*" ? alignReading(t.surface_form, t.reading) : [{ text: t.surface_form, reading: "" }];
    for (const p of pieces) {
      const last = out[out.length - 1];
      if (!p.reading && last && !last.reading) last.text += p.text;
      else out.push({ ...p });
    }
  }
  return out;
}

export type Candidate = { word: string; reading: string; pos: PartOfSpeech; surface: string; at: number };

/** Too basic to be worth a chip. */
const SKIP = new Set(["する", "ある", "いる", "なる", "できる", "いう", "言う", "こと", "もの", "とき", "時", "ところ", "所", "よう", "ため", "これ", "それ", "あれ", "ここ", "そこ", "の", "ん", "さん", "くれる", "もらう", "あげる", "いく", "くる", "行く", "来る", "おる", "やる"]);

function posOf(t: KuromojiToken): PartOfSpeech | null {
  const d = t.pos_detail_1;
  if (t.pos === "名詞") {
    if (["数", "代名詞", "非自立", "接尾", "特殊", "副詞可能"].includes(d)) return d === "副詞可能" && KANJI.test(t.surface_form) ? "noun" : null;
    if (d === "サ変接続") return "suru-verb";
    if (d === "形容動詞語幹") return "na-adjective";
    return "noun";
  }
  if (t.pos === "動詞" && d === "自立") return "verb";
  if (t.pos === "形容詞" && d === "自立") return "i-adjective";
  if (t.pos === "副詞") return "adverb";
  if (t.pos === "接続詞") return "conjunction";
  return null;
}

/**
 * Content words in order of appearance, deduplicated by dictionary form, at
 * most `max`: words with kanji, and katakana loanwords of 3+ characters.
 * `reading` is the hiragana of the dictionary form.
 */
export async function candidates(tokens: readonly KuromojiToken[], max = 8): Promise<Candidate[]> {
  const out: Candidate[] = [];
  const seen = new Set<string>();
  let at = 0;
  for (const t of mergeCompounds(fixReadings(tokens))) {
    const start = at;
    at += t.surface_form.length;
    const pos = posOf(t);
    const word = t.basic_form && t.basic_form !== "*" ? t.basic_form : t.surface_form;
    if (!pos || seen.has(word) || SKIP.has(word)) continue;
    const loanword = /^[ァ-ヺー]{3,}$/.test(word);
    if (!KANJI.test(word) && !loanword) continue;
    let reading = t.reading && t.reading !== "*" ? toHiragana(t.reading) : "";
    if (word !== t.surface_form) {
      // The reading of the dictionary form (食べ → 食べる).
      const base = await tokenize(word);
      reading = base.map((b) => (b.reading && b.reading !== "*" ? toHiragana(b.reading) : b.surface_form)).join("");
    }
    if (!reading) continue;
    seen.add(word);
    out.push({ word, reading, pos, surface: t.surface_form, at: start });
    if (out.length === max) break;
  }
  return out;
}

const isKanjiNoun = (t: KuromojiToken) =>
  t.pos === "名詞" && !["代名詞", "非自立", "数"].includes(t.pos_detail_1) && KANJI.test(t.surface_form);

/** Join runs of kanji nouns into one word (駐車 + 場 → 駐車場; 環境 + 問題 → 環境問題). */
export function mergeCompounds(tokens: readonly KuromojiToken[]): KuromojiToken[] {
  const out: KuromojiToken[] = [];
  for (const t of tokens) {
    const last = out[out.length - 1];
    if (last && isKanjiNoun(last) && isKanjiNoun(t) && (t.pos_detail_1 === "接尾" || last.pos_detail_1 !== "接尾")) {
      const surface = last.surface_form + t.surface_form;
      const reading = last.reading && t.reading && last.reading !== "*" && t.reading !== "*" ? last.reading + t.reading : "*";
      out[out.length - 1] = {
        ...last,
        surface_form: surface,
        basic_form: surface,
        reading,
        pronunciation: reading,
        // A trailing サ変 noun keeps the compound a suru-noun; a suffix makes it a plain noun.
        pos_detail_1: t.pos_detail_1 === "サ変接続" ? "サ変接続" : t.pos_detail_1 === "接尾" ? "一般" : last.pos_detail_1 === "サ変接続" ? "一般" : t.pos_detail_1,
      };
    } else out.push(t);
  }
  return out;
}

/** The sentence of `text` that contains character offset `at`. */
export function sentenceAt(text: string, at: number): string {
  const parts = text.split(/(?<=[。！？!?\n])/);
  let pos = 0;
  for (const p of parts) {
    if (at < pos + p.length) return p.trim();
    pos += p.length;
  }
  return text.trim();
}

export { tokenize };
