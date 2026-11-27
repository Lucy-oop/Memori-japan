import { describe, expect, it } from "vitest";
import { applyResult, countMistakes, type GrammarResult } from "./progress";

const at = new Date("2026-11-27T10:00:00Z");

function run(results: GrammarResult[]) {
  let s = null as ReturnType<typeof applyResult> | null;
  for (const r of results) s = applyResult(s, "q1", "mc", r, at);
  return s!;
}

describe("grammar mistakes", () => {
  it("a first right answer never enters mistakes", () => {
    expect(run(["right"])).toMatchObject({ inMistakes: false, streak: 1, attempts: 1 });
  });

  it("a wrong answer enters mistakes", () => {
    expect(run(["wrong"])).toMatchObject({ inMistakes: true, streak: 0, lastResult: "wrong" });
  });

  it("leaves mistakes only after two right answers in a row", () => {
    expect(run(["wrong", "right"]).inMistakes).toBe(true);
    expect(run(["wrong", "right", "right"]).inMistakes).toBe(false);
    expect(run(["wrong", "right", "wrong", "right"]).inMistakes).toBe(true);
  });

  it("close breaks the streak but never adds a mistake", () => {
    expect(run(["close"]).inMistakes).toBe(false);
    expect(run(["wrong", "right", "close", "right"]).inMistakes).toBe(true);
    expect(run(["wrong", "close", "right", "right"]).inMistakes).toBe(false);
  });

  it("counts items in mistakes", () => {
    const a = applyResult(null, "a", "mc", "wrong", at);
    const b = applyResult(null, "b", "sakubun", "right", at);
    const c = applyResult(null, "c", "sakubun", "wrong", at);
    expect(countMistakes({ a, b, c })).toBe(2);
  });
});
