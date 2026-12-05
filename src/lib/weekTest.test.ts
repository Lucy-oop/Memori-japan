import { describe, expect, it } from "vitest";
import { N3_GOI } from "@/content/n3/goi";
import { N3_GRAMMAR } from "@/content/n3/grammar";
import { N3_KANJI } from "@/content/n3/kanji";
import { N3_TESTS } from "@/content/n3/tests";
import type { LevelContent } from "@/content/types";
import { BLANK, buildPaper, nearMissReadings, paperForTake, nextWeekStart, scoreTake, SECTION_SIZES, shuffleTake } from "./weekTest";

const GRAMMAR = N3_GRAMMAR.map((p) => ({ ...p, test: N3_TESTS[p.id] }));
const N3: LevelContent = { level: "N3", kanji: N3_KANJI, goi: N3_GOI, grammar: GRAMMAR };
const lesson = new Map<string, { week: number; day: number }>([
  ...N3_KANJI.map((k) => [k.id, k] as const),
  ...N3_GOI.map((g) => [g.id, g] as const),
  ...GRAMMAR.flatMap((p) => [...p.questions, ...(p.test ? [p.test] : [])].map((q) => [q.id, p] as const)),
]);

describe("nearMissReadings", () => {
  it("makes long/short, voicing, sokuon and small-kana slips", () => {
    const all = nearMissReadings("ちゅうしゃじょう").flat();
    expect(all).toContain("ちゅしゃじょう"); // long → short
    expect(all).toContain("ちゅうしゃしょう"); // unvoiced
    expect(all).toContain("ちゆうしゃじょう"); // small ゅ written big
    expect(all).not.toContain("ちゅうしゃじょう");
    expect(nearMissReadings("けっせき").flat()).toContain("けせき");
  });
});

/**
 * A week is "full" when every study day has at least two words of each track
 * (enough for both papers). N3 Goi is being realigned to the book week by
 * week (docs/n3-syllabus-map.md); thinner weeks get the basic checks only,
 * and become strict again by themselves once refilled.
 */
const full = (week: number) =>
  [1, 2, 3, 4, 5, 6].every(
    (d) => N3_GOI.filter((g) => g.week === week && g.day === d).length >= 2 && N3_KANJI.filter((k) => k.week === week && k.day === d).length >= 2,
  );

describe("buildPaper (N3)", () => {
  /**
   * N3 Kanji is being realigned to the book week by week (docs/n3-syllabus-map.md).
   * Weeks listed here still hold only their kept cards; take a week out when it's refilled.
   */
  const KANJI_REFILLING: number[] = [];
  it("has every finished week complete, so its paper is held to the full 18 questions", () => {
    expect([1, 2, 3, 4, 5, 6].filter((w) => !KANJI_REFILLING.includes(w) && !full(w))).toEqual([]);
  });

  for (let week = 1; week <= 6; week++) {
    it(`week ${week}: every question is well-formed, from that week's lessons`, () => {
      for (const paper of ["A", "B"] as const) {
        const qs = buildPaper(N3, week, paper).questions;
        expect(qs.length).toBeGreaterThanOrEqual(12);
        for (const q of qs) {
          expect(new Set(q.options).size).toBe(4);
          const l = lesson.get(q.itemId)!;
          expect([l.week, l.day <= (q.track === "kanji" ? 7 : 6)]).toEqual([week, true]);
        }
        expect(new Set(qs.map((q) => q.itemId)).size).toBe(qs.length);
      }
    });

    if (!full(week)) continue;

    it(`week ${week}: papers A and B share nothing; each tests one grammar pattern per day`, () => {
      const a = buildPaper(N3, week, "A").questions;
      const b = buildPaper(N3, week, "B").questions;
      expect(b).toHaveLength(18);
      const aIds = new Set(a.map((q) => q.itemId));
      expect(b.filter((q) => aIds.has(q.itemId))).toEqual([]);
      // A day can have 2–4 patterns now (総まとめ order), so the two papers use 12 of them.
      const grammar = [...a, ...b].filter((q) => q.section === "grammar").map((q) => q.itemId);
      expect(new Set(grammar).size).toBe(12);
      const tests = new Set(GRAMMAR.filter((p) => p.week === week).map((p) => p.test!.id));
      expect(grammar.every((id) => tests.has(id))).toBe(true);
    });

    it(`week ${week}: 18 questions from the week's lessons, four distinct options, one answer`, () => {
      const paper = buildPaper(N3, week);
      expect(paper.questions).toHaveLength(18);
      const bySection = Object.fromEntries(Object.keys(SECTION_SIZES).map((s) => [s, paper.questions.filter((q) => q.section === s).length]));
      expect(bySection).toEqual(SECTION_SIZES);
      for (const q of paper.questions) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(4);
        const l = lesson.get(q.itemId)!;
        expect(l.week).toBe(week);
        expect(l.day).toBeLessThanOrEqual(q.track === "kanji" ? 7 : 6);
        if (q.section === "goiContext") expect(q.prompt).toContain(BLANK);
      }
      expect(new Set(paper.questions.map((q) => q.itemId)).size).toBe(18);
    });
  }

  it("is the same paper every time", () => {
    expect(buildPaper(N3, 2)).toEqual(buildPaper(N3, 2));
  });

  it("reshuffles options per take but keeps the right answer", () => {
    const paper = buildPaper(N3, 3);
    const a = shuffleTake(paper, "one");
    const b = shuffleTake(paper, "two");
    a.forEach((q, i) => expect(q.options[q.answer]).toBe(paper.questions[i].options[paper.questions[i].answer]));
    expect(a.map((q) => q.options.join())).not.toEqual(b.map((q) => q.options.join()));
  });

  it("uses the grammar test question when a pattern has one", () => {
    const paper = buildPaper(N3, 1);
    const ids = paper.questions.filter((q) => q.section === "grammar").map((q) => q.itemId);
    expect(ids).toHaveLength(6);
    expect(ids.every((id) => id.endsWith("-t1"))).toBe(true);
  });
});

describe("scoreTake / nextWeekStart / paperForTake", () => {
  it("alternates papers A, B, A…", () => {
    expect([0, 1, 2, 3].map(paperForTake)).toEqual(["A", "B", "A", "B"]);
  });
  it("scores per track and lists misses", () => {
    const qs = shuffleTake(buildPaper(N3, 1), "x");
    const answers = qs.map((q, i) => (i === 0 ? (q.answer + 1) % 4 : q.answer));
    const { score, missed } = scoreTake(qs, answers);
    expect(score.kanji).toEqual({ right: 5, total: 6 });
    expect(score.goi).toEqual({ right: 6, total: 6 });
    expect(missed.map((m) => m.id)).toEqual([qs[0].id]);
  });
  it("moves to the next week, or nowhere after the last", () => {
    expect(nextWeekStart(2, 6)).toEqual({ week: 3, day: 1 });
    expect(nextWeekStart(6, 6)).toBeNull();
  });
});
