import { describe, expect, it } from "vitest";
import { N3_FURIGANA } from "@/content/n3/furigana";
import { N3_GRAMMAR } from "@/content/n3/grammar";
import { N3_TESTS } from "@/content/n3/tests";
import { parseRuby, plainText } from "./ruby";

describe("parseRuby", () => {
  it("splits kanji readings, kana and phrase boundaries", () => {
    expect(parseRuby("弟{おとうと}は|申{もう}し込{こ}む")).toEqual([
      { base: "弟", rt: "おとうと" },
      { base: "は" },
      { boundary: true },
      { base: "申", rt: "もう" },
      { base: "し" },
      { base: "込", rt: "こ" },
      { base: "む" },
    ]);
  });
});

describe("N3 furigana", () => {
  it("matches every sentence, filled sentence and 作文 answer exactly", () => {
    for (const p of N3_GRAMMAR) {
      for (const q of [...p.questions, N3_TESTS[p.id]]) {
        expect(plainText(N3_FURIGANA[`${q.id}:s`]), q.id).toBe(q.sentence);
        expect(plainText(N3_FURIGANA[`${q.id}:f`]), q.id).toBe(q.full);
        q.options.forEach((o, i) => {
          const m = N3_FURIGANA[`${q.id}:o${i}`];
          if (m) expect(plainText(m), `${q.id}:o${i}`).toBe(o);
        });
      }
      for (const s of p.sakubun) expect(plainText(N3_FURIGANA[s.id]), s.id).toBe(s.answer);
    }
  });

  it("only uses hiragana in readings", () => {
    for (const [k, m] of Object.entries(N3_FURIGANA))
      for (const seg of parseRuby(m)) if ("rt" in seg && seg.rt !== undefined) expect(/^[ぁ-ゖー]+$/.test(seg.rt), `${k}: ${seg.rt}`).toBe(true);
  });
});
