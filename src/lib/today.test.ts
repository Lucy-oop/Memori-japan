import { describe, expect, it } from "vitest";
import { summarizeToday, type TodayInput } from "./today";

const base: TodayInput = {
  dailyNewLimit: 20,
  kanji: { due: 0, newAvailable: 12 },
  goi: { due: 0, newAvailable: 12 },
  grammarQuestions: 10,
  mistakes: 0,
  done: 0,
};

describe("summarizeToday", () => {
  it("splits the daily new-card limit between Kanji and Goi", () => {
    const s = summarizeToday(base);
    expect(s.kanji.new + s.goi.new).toBe(20);
    expect(s.kanji.new).toBe(10);
    expect(s.goi.new).toBe(10);
  });

  it("gives unused share to the other track", () => {
    const s = summarizeToday({ ...base, kanji: { due: 0, newAvailable: 3 } });
    expect(s.kanji.new).toBe(3);
    expect(s.goi.new).toBe(12);
  });

  it("never introduces more than are available", () => {
    const s = summarizeToday({ ...base, dailyNewLimit: 30 });
    expect(s.kanji.new).toBe(12);
    expect(s.goi.new).toBe(12);
  });

  it("counts due cards and questions in the total", () => {
    const s = summarizeToday({ ...base, kanji: { due: 5, newAvailable: 12 } });
    expect(s.total).toBe(5 + 10 + 10 + 10);
  });

  it("reports zero minutes once everything is done", () => {
    const s = summarizeToday({ ...base, done: 999 });
    expect(s.done).toBe(s.total);
    expect(s.minutes).toBe(0);
  });

  it("estimates at least a minute while work remains", () => {
    const s = summarizeToday({ ...base, dailyNewLimit: 10, grammarQuestions: 0, kanji: { due: 0, newAvailable: 1 }, goi: { due: 0, newAvailable: 0 } });
    expect(s.minutes).toBe(1);
  });
});
