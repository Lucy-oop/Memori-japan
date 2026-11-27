import { describe, expect, it } from "vitest";
import { applyMistake, canStepToday, gradeResult, localDay, type MistakeResult, type MistakeState } from "./mistakes";

const day = (n: number) => new Date(2026, 10, n, 10, 0, 0); // Nov n, local time

function run(steps: [MistakeResult, number][]): MistakeState {
  let s: MistakeState | null = null;
  for (const [r, d] of steps) s = applyMistake(s, r, day(d));
  return s!;
}

describe("mistakes rule", () => {
  it("right answers never add a mistake", () => {
    expect(run([["right", 1], ["close", 1]]).inMistakes).toBe(false);
  });

  it("a wrong answer adds it and counts the miss", () => {
    expect(run([["wrong", 1]])).toEqual({ inMistakes: true, streak: 0, misses: 1, lastStepOn: localDay(day(1)) });
  });

  it("the miss day is that day's step: right the same day doesn't count", () => {
    expect(run([["wrong", 1], ["right", 1]]).streak).toBe(0);
  });

  it("clears after right answers on two later days", () => {
    expect(run([["wrong", 1], ["right", 2]])).toMatchObject({ inMistakes: true, streak: 1 });
    expect(run([["wrong", 1], ["right", 2], ["right", 3]])).toMatchObject({ inMistakes: false, streak: 0, misses: 1 });
  });

  it("only one step per day", () => {
    expect(run([["wrong", 1], ["right", 2], ["right", 2]])).toMatchObject({ inMistakes: true, streak: 1 });
  });

  it("close and wrong reset the run", () => {
    expect(run([["wrong", 1], ["right", 2], ["close", 3]])).toMatchObject({ inMistakes: true, streak: 0 });
    expect(run([["wrong", 1], ["right", 2], ["wrong", 3]])).toMatchObject({ inMistakes: true, streak: 0, misses: 2 });
  });

  it("close resets but leaves the day open for a step", () => {
    expect(run([["wrong", 1], ["close", 2], ["right", 2]])).toMatchObject({ streak: 1 });
  });

  it("knows whether today can move it", () => {
    const s = run([["wrong", 1]]);
    expect(canStepToday(s, day(1))).toBe(false);
    expect(canStepToday(s, day(2))).toBe(true);
    expect(canStepToday(run([["right", 1]]), day(2))).toBe(false);
  });

  it("maps flashcard grades", () => {
    expect([1, 2, 3, 4].map((g) => gradeResult(g as 1))).toEqual(["wrong", "close", "right", "right"]);
  });
});
