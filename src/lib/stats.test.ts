import { describe, expect, it } from "vitest";
import { byDay, daysUntil, examDate, heatmap, pace, resolveExam, streaks, upcomingSessions, weekBars, type ActivityRow } from "./stats";

const NOW = new Date(2026, 10, 29, 10); // Sun 29 Nov 2026
const row = (day: string, answers: number, extra: Partial<ActivityRow> = {}): ActivityRow => ({ day, track: "kanji", answers, correct: answers, newItems: 0, seconds: answers * 10, ...extra });

describe("exam sessions", () => {
  it("is the first Sunday of July / December", () => {
    expect(examDate("2026-12")?.toDateString()).toBe(new Date(2026, 11, 6).toDateString());
    expect(examDate("2027-07")?.toDateString()).toBe(new Date(2027, 6, 4).toDateString());
    expect(examDate("2027-09")).toBeNull();
  });
  it("lists the next three sittings and defaults to one at least 30 days away", () => {
    expect(upcomingSessions(NOW)).toEqual(["2026-12", "2027-07", "2027-12"]);
    expect(daysUntil(examDate("2026-12")!, NOW)).toBe(7);
    expect(resolveExam(null, NOW)).toBe("2027-07");
    expect(resolveExam("2026-12", NOW)).toBe("2026-12");
    expect(resolveExam("none", NOW)).toBeNull();
  });
});

describe("streaks and heatmap", () => {
  const days = byDay([row("2026-11-29", 5), row("2026-11-28", 3), row("2026-11-27", 1), row("2026-11-20", 2), row("2026-11-19", 2), row("2026-11-18", 2), row("2026-11-17", 2)]);
  it("counts the current streak, the longest run and study days", () => {
    expect(streaks(days, NOW)).toEqual({ current: 3, longest: 4, total: 7 });
  });
  it("keeps yesterday's streak alive in the morning", () => {
    expect(streaks(byDay([row("2026-11-28", 1), row("2026-11-27", 1)]), NOW).current).toBe(2);
    expect(streaks(byDay([row("2026-11-26", 1)]), NOW).current).toBe(0);
  });
  it("builds Monday-first weeks ending this week, levels by busiest day", () => {
    const grid = heatmap(days, NOW, 26);
    expect(grid).toHaveLength(26);
    const last = grid[25];
    expect(last[0].day).toBe("2026-11-23");
    expect(last[6]).toMatchObject({ day: "2026-11-29", answers: 5, level: 4, future: false });
    expect(last[5].level).toBe(3);
    expect(grid[24][3]).toMatchObject({ day: "2026-11-19", level: 2 });
  });
  it("splits this week's bars by track", () => {
    const bars = weekBars(byDay([row("2026-11-24", 4), row("2026-11-24", 2, { track: "grammar" })]), NOW);
    expect(bars[1]).toMatchObject({ day: "2026-11-24", answers: 6 });
    expect(bars[1].byTrack).toMatchObject({ kanji: 4, grammar: 2 });
  });
});

describe("pace", () => {
  it("needs three study days and some new items", () => {
    expect(pace([row("2026-11-29", 5, { newItems: 5 }), row("2026-11-28", 5, { newItems: 5 })], NOW, 100)).toBeNull();
    expect(pace([row("2026-11-29", 5), row("2026-11-28", 5), row("2026-11-27", 5)], NOW, 100)).toBeNull();
  });
  it("projects the finish from the last 14 days' new-item rate", () => {
    const rows = [row("2026-11-29", 9, { newItems: 14 }), row("2026-11-25", 9, { newItems: 14 }), row("2026-11-20", 9, { newItems: 14 }), row("2026-11-01", 9, { newItems: 500 })];
    const p = pace(rows, NOW, 30)!;
    expect(p.perDay).toBe(3);
    expect(p.finish.toDateString()).toBe(new Date(2026, 11, 9).toDateString());
  });
});
