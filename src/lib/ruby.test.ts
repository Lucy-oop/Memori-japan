import { describe, expect, it } from "vitest";
import { loadFurigana, loadLevel } from "@/content";
import { LEVEL_SOURCES } from "@/content/sources";
import { JLPT_LEVELS } from "@/lib/profile";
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

describe.each(JLPT_LEVELS.filter((l) => LEVEL_SOURCES[l]))("%s furigana", (level) => {
  it("matches every sentence, filled sentence and 作文 answer exactly", async () => {
    const content = await loadLevel(level);
    const fur = await loadFurigana(level);
    expect(content.grammar.length, level).toBeGreaterThan(0);
    for (const p of content.grammar) {
      for (const q of [...p.questions, ...(p.test ? [p.test] : [])]) {
        expect(plainText(fur[`${q.id}:s`] ?? ""), q.id).toBe(q.sentence);
        expect(plainText(fur[`${q.id}:f`] ?? ""), q.id).toBe(q.full);
        q.options.forEach((o, i) => {
          const m = fur[`${q.id}:o${i}`];
          if (m) expect(plainText(m), `${q.id}:o${i}`).toBe(o);
        });
      }
      for (const s of p.sakubun) expect(plainText(fur[s.id] ?? ""), s.id).toBe(s.answer);
    }
  });

  it("only uses hiragana in readings", async () => {
    for (const [k, m] of Object.entries(await loadFurigana(level)))
      for (const seg of parseRuby(m)) if ("rt" in seg && seg.rt !== undefined) expect(/^[ぁ-ゖー]+$/.test(seg.rt), `${k}: ${seg.rt}`).toBe(true);
  });
});
