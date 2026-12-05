// The N3 grammar rebuild (総まとめ 文法 order), checked while it is written week
// by week and before it replaces src/content/n3/grammar.ts.
import { describe, expect, it } from "vitest";
import { plainText } from "@/lib/ruby";
import { N3_GRAMMAR } from "../n3/grammar";
import { N4_GRAMMAR } from "../n4/grammar";
import { N5_GRAMMAR } from "../n5/grammar";
import { ORDER_SLOT, ORDER_STAR, filledSentence, type GrammarQuestion } from "../types";
import { N3_FURIGANA_V2 } from "./furigana";
import { N3_GRAMMAR_V2 } from "./grammar";
import { N3_TESTS_V2 } from "./tests";

const MYANMAR = /[က-႟]/;
/** "〜ちゃう／〜とく" → ["ちゃう", "とく"]: the forms a pattern name lists. */
const forms = (pattern: string) =>
  pattern
    .replace(/（[^）]*）/g, "")
    .split(/[／・]/)
    .map((s) => s.replace(/[〜\s]/g, "").replace(/\(.*?\)/g, ""))
    .filter(Boolean);

function check(q: GrammarQuestion) {
  expect(q.options, q.id).toHaveLength(4);
  expect(new Set(q.options).size, `${q.id} distinct options`).toBe(4);
  if (q.order) {
    expect(q.sentence.split(ORDER_SLOT).length - 1, `${q.id} slots`).toBe(3);
    expect(q.sentence.split(ORDER_STAR).length - 1, `${q.id} star`).toBe(1);
    expect([...q.order].sort(), q.id).toEqual([0, 1, 2, 3]);
    const star = q.sentence.match(/＿＿＿|＿★＿/g)!.indexOf(ORDER_STAR);
    expect(q.order[star], `${q.id} ★`).toBe(q.answer);
  } else expect(q.sentence.split("（　）").length, `${q.id} blank`).toBe(2);
  expect(q.full, q.id).toBe(filledSentence(q));
  expect(MYANMAR.test(q.translationMy) && q.translationEn.trim() !== "", q.id).toBe(true);
  for (const key of [`${q.id}:s`, `${q.id}:f`]) {
    expect(N3_FURIGANA_V2[key], `${key} furigana`).toBeDefined();
    expect(plainText(N3_FURIGANA_V2[key]), key).toBe(key.endsWith(":s") ? q.sentence : q.full);
  }
}

describe("N3 grammar v2 (総まとめ order)", () => {
  it("has 8 questions per pattern: 5 × 問題1 then 3 × 問題2", () => {
    for (const g of N3_GRAMMAR_V2) {
      expect(g.questions.map((q) => (q.order ? 2 : 1)), g.id).toEqual([1, 1, 1, 1, 1, 2, 2, 2]);
      g.questions.forEach((q, i) => expect(q.id).toBe(`${g.id}-q${i + 1}`));
      for (const q of g.questions) check(q);
      const full = g.questions.map((q) => q.full);
      expect(full.filter((x, i) => full.indexOf(x) !== i), g.id).toEqual([]);
    }
  });

  it("has a Day 7 test question and three 作文 per pattern", () => {
    for (const g of N3_GRAMMAR_V2) {
      const t = N3_TESTS_V2[g.id];
      expect(t?.id, g.id).toBe(`${g.id}-t1`);
      check(t);
      expect(g.questions.map((q) => q.full), t.id).not.toContain(t.full);
      expect(g.sakubun.map((s) => s.id)).toEqual([1, 2, 3].map((n) => `${g.id}-s${n}`));
      for (const s of g.sakubun) {
        expect(s.answer.includes(s.highlight) && s.highlight !== "", s.id).toBe(true);
        expect(MYANMAR.test(s.my), s.id).toBe(true);
        expect(plainText(N3_FURIGANA_V2[s.id] ?? ""), s.id).toBe(s.answer);
      }
    }
  });

  it("follows the plan: weeks 1–6, days 1–6, ids unique", () => {
    const ids = N3_GRAMMAR_V2.map((g) => g.id);
    expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
    for (const g of N3_GRAMMAR_V2) {
      expect(g.week >= 1 && g.week <= 6 && g.day >= 1 && g.day <= 6, g.id).toBe(true);
      expect(MYANMAR.test(g.meaningMy) && MYANMAR.test(g.explanationMy), g.id).toBe(true);
    }
  });

  it("keeps the questions, test and 作文 ids of patterns carried over from the old deck", () => {
    const old = new Map(N3_GRAMMAR.map((g) => [g.id, g]));
    for (const g of N3_GRAMMAR_V2.filter((g) => old.has(g.id))) {
      const before = old.get(g.id)!;
      expect(g.questions.slice(0, 3).map((q) => q.id), g.id).toEqual(before.questions.map((q) => q.id));
      expect(g.sakubun.map((s) => s.id), g.id).toEqual(before.sakubun.map((s) => s.id));
    }
  });

  it("never repeats an N4 or N5 pattern", () => {
    const lower = new Set([...N4_GRAMMAR, ...N5_GRAMMAR].flatMap((g) => forms(g.pattern)));
    const clashes = N3_GRAMMAR_V2.flatMap((g) => forms(g.pattern).filter((f) => lower.has(f)).map((f) => `${g.id}: ${f}`));
    expect(clashes).toEqual([]);
  });
});
