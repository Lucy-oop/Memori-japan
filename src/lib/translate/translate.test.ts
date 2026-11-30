import { describe, expect, it } from "vitest";
import { cleanOcr } from "./ocr";
import type { LevelContent } from "@/content/types";
import { N3_GOI } from "@/content/n3/goi";
import { N3_GRAMMAR } from "@/content/n3/grammar";
import { N3_KANJI } from "@/content/n3/kanji";
import { matchGrammar, matchVocab } from "./match";
import { jstDay, looksLikeZawgyi, nextJstMidnight, validateResult, type VocabItem } from "./types";

const content: LevelContent = { level: "N3", kanji: N3_KANJI, goi: N3_GOI, grammar: N3_GRAMMAR };
const vocab = (word: string, reading: string): VocabItem => ({
  word, reading, pos: "noun", jlpt: "N3", meaningMy: "x", meaningEn: "x", exampleJa: "", exampleMy: "", exampleEn: "",
});

describe("JST reset", () => {
  it("resets at the next 00:00 Japan time", () => {
    // 2026-11-28 14:59 UTC = 23:59 JST → resets 15:00 UTC the same day
    expect(nextJstMidnight(new Date("2026-11-28T14:59:00Z")).toISOString()).toBe("2026-11-28T15:00:00.000Z");
    // 15:00 UTC = 00:00 JST on the 29th → next reset is 24 h later
    expect(nextJstMidnight(new Date("2026-11-28T15:00:00Z")).toISOString()).toBe("2026-11-29T15:00:00.000Z");
  });
  it("names the Japan calendar day", () => {
    expect(jstDay(new Date("2026-11-28T14:59:00Z"))).toBe("2026-11-28");
    expect(jstDay(new Date("2026-11-28T15:00:00Z"))).toBe("2026-11-29");
  });
});

describe("Zawgyi detection", () => {
  it("passes Unicode Burmese", () => {
    expect(looksLikeZawgyi("မင်္ဂလာပါ။ ကျွန်တော် ကျောင်းသွားမယ်။")).toBe(false);
    expect(looksLikeZawgyi("hello")).toBe(false);
  });
  it("flags Zawgyi ordering and code points", () => {
    expect(looksLikeZawgyi("ေကာင္း")).toBe(true); // ေကာင္း (Zawgyi order)
    expect(looksLikeZawgyi("ကၠ")).toBe(true);
  });
});

describe("validateResult", () => {
  it("rejects junk and fills safe defaults", () => {
    expect(validateResult(null)).toBeNull();
    expect(validateResult({ sourceLanguage: "fr" })).toBeNull();
    const r = validateResult({
      sourceLanguage: "ja", japanese: "雨", burmese: "မိုး", english: "rain",
      vocab: [{ word: "雨", reading: "あめ", pos: "weird", jlpt: "N5", meaningMy: "မိုး", meaningEn: "rain" }, { word: "" }],
      grammar: [{ pattern: "〜ても", meaningMy: "x", meaningEn: "even if" }],
    });
    expect(r?.segments).toEqual([{ text: "雨", reading: "" }]);
    expect(r?.vocab).toHaveLength(1);
    expect(r?.vocab[0].pos).toBe("noun");
    expect(r?.grammar[0].knownPattern).toBe("");
  });
});

describe("matching built-in content", () => {
  it("finds Goi by written form + reading, then Kanji compounds", () => {
    expect(matchVocab([content], vocab("駐車", "ちゅうしゃ"))).toMatchObject({ track: "goi", card: { id: "n3-v-chuusha" } });
    expect(matchVocab([content], vocab("駐車場", "ちゅうしゃじょう"))).toMatchObject({ track: "kanji", card: { id: "n3-k-chuushajou" } });
    expect(matchVocab([content], vocab("駐車", "ちゅうしゃx"))).toBeNull();
  });
  it("matches grammar by name, ignoring 〜, notes in brackets and alternate forms", () => {
    const g = (pattern: string, knownPattern = "") => ({ pattern, knownPattern, meaningMy: "", meaningEn: "" });
    expect(matchGrammar([content], g("〜てばかりいる"))?.id).toBe("n3-g-te-bakari");
    expect(matchGrammar([content], g("ないわけにはいかない"))?.id).toBe("n3-g-wake-ni-wa-ikanai");
    expect(matchGrammar([content], g("x", "〜ほど（程度）"))?.id).toBe("n3-g-hodo-degree");
    expect(matchGrammar([content], g("〜てもいい"))).toBeNull();
  });
});

describe("cleanOcr", () => {
  it("removes the spaces Tesseract puts between Japanese characters", () => {
    expect(cleanOcr("駐 車 場 に 車 を\n\n止 め な い で く だ さ い 。 ")).toBe("駐車場に車を\n止めないでください。");
    // Japanese-only reader: a line with no Japanese is margin noise.
    expect(cleanOcr("Open 9 am - 5 pm")).toBe("");
  });
});
