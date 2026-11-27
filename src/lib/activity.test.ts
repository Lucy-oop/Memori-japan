import { describe, expect, it } from "vitest";
import { currentStreak, toDays, weekStrip } from "./activity";

// Thursday 26 Nov 2026, local time.
const now = new Date(2026, 10, 26, 15, 0, 0);

describe("weekStrip", () => {
  it("is Monday-first and marks today, done and future days", () => {
    const strip = weekStrip(["2026-11-23", "2026-11-26", "2026-11-20"], now);
    expect(strip.map((c) => c.day)).toEqual([
      "2026-11-23", "2026-11-24", "2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29",
    ]);
    expect(strip.map((c) => c.done)).toEqual([true, false, false, true, false, false, false]);
    expect(strip.findIndex((c) => c.isToday)).toBe(3);
    expect(strip.filter((c) => c.future).length).toBe(3);
  });

  it("handles Sunday as the last day of the week", () => {
    const sunday = new Date(2026, 10, 29, 9, 0, 0);
    expect(weekStrip([], sunday)[6]).toMatchObject({ day: "2026-11-29", isToday: true });
  });
});

describe("currentStreak", () => {
  it("counts back from today", () => {
    expect(currentStreak(["2026-11-24", "2026-11-25", "2026-11-26"], now)).toBe(3);
  });
  it("still counts from yesterday before today's study", () => {
    expect(currentStreak(["2026-11-24", "2026-11-25"], now)).toBe(2);
  });
  it("is 0 after a missed day", () => {
    expect(currentStreak(["2026-11-23", "2026-11-24"], now)).toBe(0);
  });
});

describe("toDays", () => {
  it("groups timestamps by local day", () => {
    const a = new Date(2026, 10, 26, 8).toISOString();
    const b = new Date(2026, 10, 26, 22).toISOString();
    expect([...toDays([a, b])]).toEqual(["2026-11-26"]);
  });
});
