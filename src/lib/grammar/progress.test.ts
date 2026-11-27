import { describe, expect, it } from "vitest";
import { applyResult, countMistakes, normalize, type GrammarItemState } from "./progress";

const day = (n: number) => new Date(2026, 10, n, 10, 0, 0);

describe("grammar progress", () => {
  it("applies the shared mistakes rule and counts attempts", () => {
    let s = applyResult(null, "q1", "mc", "wrong", day(1));
    expect(s).toMatchObject({ itemId: "q1", kind: "mc", inMistakes: true, misses: 1, attempts: 1, lastResult: "wrong" });
    s = applyResult(s, "q1", "mc", "right", day(2));
    s = applyResult(s, "q1", "mc", "right", day(3));
    expect(s).toMatchObject({ inMistakes: false, attempts: 3, misses: 1 });
  });

  it("fills in fields missing from older saved states", () => {
    const old = { itemId: "q", kind: "mc", attempts: 1, streak: 0, inMistakes: true, lastResult: "wrong", lastAt: "" } as unknown as GrammarItemState;
    expect(normalize(old)).toMatchObject({ misses: 1, lastStepOn: null });
  });

  it("counts items in mistakes", () => {
    const a = applyResult(null, "a", "mc", "wrong", day(1));
    const b = applyResult(null, "b", "sakubun", "right", day(1));
    const c = applyResult(null, "c", "sakubun", "wrong", day(1));
    expect(countMistakes({ a, b, c })).toBe(2);
  });
});
