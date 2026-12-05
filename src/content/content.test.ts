// Guards the built-in content. Every level added later is checked the same way.
import { describe, expect, it } from "vitest";
import { JLPT_LEVELS } from "@/lib/profile";
import { loadLevel } from "./index";
import { ORDER_SLOT, ORDER_STAR, filledSentence, type GrammarQuestion, type LevelContent } from "./types";

const KANA = /^[ぁ-ゖァ-ヺー・]+$/;
const KANA_SENTENCE = /^[ぁ-ゖァ-ヺー、。！？「」・\s〜]+$/;
const MYANMAR = /[က-႟]/;
const LATIN = /[A-Za-z]/;
const KANJI = /[一-鿿々]/g;

const levels: LevelContent[] = [];

describe("built-in content", async () => {
  for (const level of JLPT_LEVELS) levels.push(await loadLevel(level));

  const allIds = levels.flatMap((l) => [
    ...l.kanji.map((k) => k.id),
    ...l.goi.map((g) => g.id),
    ...l.grammar.flatMap((g) => [g.id, ...g.questions.map((q) => q.id), ...(g.test ? [g.test.id] : []), ...g.sakubun.map((s) => s.id)]),
  ]);

  it("never repeats a Kanji compound or a Goi word across levels", () => {
    const kanji = levels.flatMap((l) => l.kanji.map((k) => `${k.compound} (${l.level})`));
    const goi = levels.flatMap((l) => l.goi.map((g) => `${g.kana}|${g.kanji ?? ""} (${l.level})`));
    const repeats = (list: string[]) => {
      const bare = list.map((x) => x.replace(/ \(N\d\)$/, ""));
      return list.filter((_, i) => bare.indexOf(bare[i]) !== i || bare.lastIndexOf(bare[i]) !== i);
    };
    expect(repeats(kanji)).toEqual([]);
    expect(repeats(goi)).toEqual([]);
  });

  it("keeps a level's Goi words and Kanji cards distinct (N5 on; N3 follows its books)", () => {
    for (const l of levels.filter((x) => x.level !== "N3")) {
      const cards = new Set(l.kanji.map((k) => k.compound));
      expect(l.goi.filter((g) => cards.has(g.kanji ?? g.kana)).map((g) => g.id), l.level).toEqual([]);
    }
  });

  it("gives each kanji the same data at every level (one shared table)", () => {
    const seen = new Map<string, string>();
    for (const l of levels)
      for (const k of l.kanji)
        for (const p of k.parts) {
          const data = JSON.stringify(p);
          expect(seen.get(p.char) ?? data, `${k.id} ${p.char}`).toBe(data);
          seen.set(p.char, data);
        }
  });

  it("has unique ids across every level", () => {
    const dupes = allIds.filter((id, i) => allIds.indexOf(id) !== i);
    expect(dupes).toEqual([]);
  });

  it("prefixes ids with their level", () => {
    for (const l of levels) {
      const prefix = `${l.level.toLowerCase()}-`;
      for (const item of [...l.kanji, ...l.goi, ...l.grammar]) expect(item.id.startsWith(prefix), item.id).toBe(true);
    }
  });

  it("places items in weeks 1–6 at their own level: Goi and Grammar on Days 1–6, Kanji on Days 1–7", () => {
    for (const l of levels) {
      for (const item of [...l.kanji, ...l.goi, ...l.grammar]) {
        expect(item.level, item.id).toBe(l.level);
        expect(item.week >= 1 && item.week <= 6, item.id).toBe(true);
      }
      // The 総まとめ 漢字 book teaches kanji on Day 7 too; Goi and Grammar keep Day 7 for review.
      for (const item of l.kanji) expect(item.day >= 1 && item.day <= 7, item.id).toBe(true);
      for (const item of [...l.goi, ...l.grammar]) expect(item.day >= 1 && item.day <= 6, `${item.id}: day 7 is review only`).toBe(true);
    }
  });

  describe.each(levels.filter((l) => l.kanji.length > 0).map((l) => [l.level, l] as const))("%s kanji", (_, l) => {
    it("has kana readings and one part per kanji", () => {
      for (const k of l.kanji) {
        expect(KANA.test(k.reading), `${k.id} reading`).toBe(true);
        const chars = k.compound.match(KANJI) ?? [];
        expect(k.parts.map((p) => p.char), k.id).toEqual(chars);
        for (const p of k.parts) {
          for (const on of p.on) expect(/^[ァ-ヺー]+$/.test(on), `${k.id} on ${on}`).toBe(true);
          for (const kun of p.kun) expect(/^[ぁ-ゖ・]+$/.test(kun), `${k.id} kun ${kun}`).toBe(true);
          expect(p.on.length + p.kun.length > 0, `${k.id} ${p.char} has a reading`).toBe(true);
        }
      }
    });

    it("has Burmese and English meanings", () => {
      for (const k of l.kanji) {
        expect(MYANMAR.test(k.meaningMy) && !LATIN.test(k.meaningMy), k.id).toBe(true);
        expect(k.meaningEn.trim(), k.id).not.toBe("");
        for (const p of k.parts) expect(MYANMAR.test(p.meaningMy), `${k.id} ${p.char}`).toBe(true);
      }
    });

    it("gives each kanji character the same data everywhere it appears", () => {
      const seen = new Map<string, string>();
      for (const k of l.kanji) {
        for (const p of k.parts) {
          const data = JSON.stringify(p);
          const first = seen.get(p.char);
          if (first) expect(data, `${k.id} ${p.char}`).toBe(first);
          else seen.set(p.char, data);
        }
      }
    });

    it("has no duplicate compounds", () => {
      const seen = l.kanji.map((k) => k.compound);
      expect(seen.filter((c, i) => seen.indexOf(c) !== i)).toEqual([]);
    });
  });

  describe.each(levels.filter((l) => l.goi.length > 0).map((l) => [l.level, l] as const))("%s goi", (_, l) => {
    it("has kana words, kana example readings and both languages", () => {
      for (const g of l.goi) {
        expect(KANA.test(g.kana), `${g.id} kana`).toBe(true);
        expect(KANA_SENTENCE.test(g.example.reading), `${g.id} example reading`).toBe(true);
        expect(MYANMAR.test(g.meaningMy), `${g.id} meaningMy`).toBe(true);
        expect(MYANMAR.test(g.example.my), `${g.id} example.my`).toBe(true);
        expect(g.meaningEn.trim() && g.example.en.trim() && g.example.ja.trim(), g.id).toBeTruthy();
      }
    });

    it("has no duplicate words", () => {
      const keys = l.goi.map((g) => `${g.kana}|${g.kanji ?? ""}`);
      expect(keys.filter((c, i) => keys.indexOf(c) !== i)).toEqual([]);
    });
  });

  describe.each(levels.filter((l) => l.grammar.length > 0).map((l) => [l.level, l] as const))("%s grammar", (_, l) => {
    it("has well-formed quiz questions (3, or 8 in JLPT formats)", () => {
      for (const g of l.grammar) {
        expect([3, 8], g.id).toContain(g.questions.length);
        for (const q of g.questions) checkQuestion(q);
        // 8-question patterns: 5 × 問題1 (blank) then 3 × 問題2 (★ ordering).
        if (g.questions.length === 8) expect(g.questions.map((q) => (q.order ? 2 : 1)), g.id).toEqual([1, 1, 1, 1, 1, 2, 2, 2]);
        // No two questions of a pattern share a sentence.
        const sentences = g.questions.map((q) => q.full);
        expect(sentences.filter((x, i) => sentences.indexOf(x) !== i), g.id).toEqual([]);
      }
    });

    it("has one new Day 7 test question per pattern", () => {
      for (const g of l.grammar) {
        const q = g.test;
        expect(q, `${g.id} test question`).toBeDefined();
        if (!q) continue;
        expect(q.id).toBe(`${g.id}-t1`);
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size, `${q.id} distinct options`).toBe(4);
        expect([0, 1, 2, 3]).toContain(q.answer);
        expect(q.sentence.split("（　）").length, `${q.id} one blank`).toBe(2);
        expect(q.full, `${q.id} full`).toBe(q.sentence.replace("（　）", q.options[q.answer]));
        expect(MYANMAR.test(q.translationMy) && q.translationEn.trim() !== "", q.id).toBe(true);
        // Not a copy of a daily quiz sentence.
        expect(g.questions.map((d) => d.sentence), q.id).not.toContain(q.sentence);
      }
    });

    it("has three 作文 items whose highlight is in the answer", () => {
      for (const g of l.grammar) {
        expect(g.sakubun, g.id).toHaveLength(3);
        for (const s of g.sakubun) {
          expect(s.answer.includes(s.highlight) && s.highlight !== "", `${s.id} highlight`).toBe(true);
          expect(MYANMAR.test(s.my) && s.en.trim() !== "", s.id).toBe(true);
          for (const h of s.hints) expect(KANA.test(h.reading), `${s.id} hint ${h.ja}`).toBe(true);
        }
      }
    });

    it("has no duplicate patterns", () => {
      const seen = l.grammar.map((g) => g.pattern);
      expect(seen.filter((p, i) => seen.indexOf(p) !== i)).toEqual([]);
    });

    it("explains every pattern in both languages", () => {
      for (const g of l.grammar) {
        expect(MYANMAR.test(g.meaningMy) && MYANMAR.test(g.explanationMy), g.id).toBe(true);
        expect(g.meaningEn.trim() && g.explanationEn.trim() && g.formation.trim(), g.id).toBeTruthy();
      }
    });
  });
});

function checkQuestion(q: GrammarQuestion) {
  expect(q.options, q.id).toHaveLength(4);
  expect(new Set(q.options).size, `${q.id} distinct options`).toBe(4);
  expect([0, 1, 2, 3], q.id).toContain(q.answer);
  if (q.order) {
    // 問題2: three plain slots + one ★, every piece used once, ★ holds the answer.
    expect(q.sentence.split(ORDER_SLOT).length - 1, `${q.id} slots`).toBe(3);
    expect(q.sentence.split(ORDER_STAR).length - 1, `${q.id} star`).toBe(1);
    expect([...q.order].sort(), `${q.id} order`).toEqual([0, 1, 2, 3]);
    const star = q.sentence.match(/＿＿＿|＿★＿/g)!.indexOf(ORDER_STAR);
    expect(q.order[star], `${q.id} ★ piece`).toBe(q.answer);
  } else {
    expect(q.sentence.split("（　）").length, `${q.id} one blank`).toBe(2);
  }
  expect(q.full, `${q.id} full`).toBe(filledSentence(q));
  expect(MYANMAR.test(q.translationMy) && q.translationEn.trim() !== "", q.id).toBe(true);
}
