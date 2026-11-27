import { describe, expect, it } from "vitest";
import { newCardShares, summarizeToday, type TodayInput, type TrackToday } from "./today";

const fresh = (newAvailable: number): TrackToday => ({ due: 0, newAvailable, introducedToday: 0, reviewedToday: 0 });

const base: TodayInput = {
  dailyNewLimit: 20,
  kanji: fresh(48),
  goi: fresh(144),
  grammarQuestions: 6,
  mistakes: 0,
};

describe("newCardShares", () => {
  it("splits the limit between Kanji and Goi", () => {
    expect(newCardShares(20, 48, 144)).toEqual({ kanji: 10, goi: 10 });
  });

  it("gives unused share to the other track", () => {
    expect(newCardShares(20, 3, 144)).toEqual({ kanji: 3, goi: 17 });
    expect(newCardShares(20, 48, 2)).toEqual({ kanji: 18, goi: 2 });
  });

  it("never exceeds what exists", () => {
    expect(newCardShares(30, 5, 4)).toEqual({ kanji: 5, goi: 4 });
  });
});

describe("summarizeToday", () => {
  it("counts new cards, questions and time for a fresh day", () => {
    const s = summarizeToday(base);
    expect(s.kanji).toEqual({ due: 0, new: 10 });
    expect(s.goi).toEqual({ due: 0, new: 10 });
    expect(s.done).toBe(0);
    expect(s.total).toBe(26);
    expect(s.minutes).toBeGreaterThan(0);
  });

  it("doesn't re-split the limit after some cards are learned", () => {
    const s = summarizeToday({ ...base, kanji: { due: 0, newAvailable: 38, introducedToday: 10, reviewedToday: 10 } });
    expect(s.kanji.new).toBe(0);
    expect(s.goi.new).toBe(10);
    expect(s.done).toBe(10);
    expect(s.total).toBe(10 + 10 + 6);
  });

  it("adds due reviews to what's left", () => {
    const s = summarizeToday({ ...base, kanji: { ...fresh(48), due: 5 } });
    expect(s.total).toBe(5 + 10 + 10 + 6);
  });

  it("reports zero minutes once everything is done", () => {
    const s = summarizeToday({
      dailyNewLimit: 10,
      kanji: { due: 0, newAvailable: 0, introducedToday: 5, reviewedToday: 5 },
      goi: { due: 0, newAvailable: 0, introducedToday: 5, reviewedToday: 5 },
      grammarQuestions: 0,
      mistakes: 0,
    });
    expect(s.done).toBe(s.total);
    expect(s.minutes).toBe(0);
  });
});
