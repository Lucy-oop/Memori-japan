import { describe, expect, it } from "vitest";
import type { LevelContent } from "@/content/types";
import { computeToday, currentLesson, durationParts } from "./plan";
import { EMPTY_SNAPSHOT, type ProgressSnapshot } from "./progress/types";
import type { StoredCard } from "./srs/scheduler";

const now = new Date("2026-11-27T10:00:00Z");

const k = (id: string, week: number, day: number) =>
  ({ id, level: "N3", week, day, compound: id, reading: "あ", meaningEn: "x", meaningMy: "x", parts: [] }) as LevelContent["kanji"][number];

const content: LevelContent = {
  level: "N3",
  kanji: [k("a", 1, 1), k("b", 1, 2), k("c", 2, 1)],
  goi: [],
  grammar: [],
};

const seen = (...ids: string[]): ProgressSnapshot => ({
  states: Object.fromEntries(
    ids.map((id) => [
      id,
      { cardId: id, state: 2, scheduleStatus: "review", dueAt: "2026-12-30T00:00:00Z", lastReviewAt: null, stability: 1, stabilityFast: 1, difficulty: 1, scheduledDays: 1, learningStep: 0, reps: 1, lapses: 0 } satisfies StoredCard,
    ]),
  ),
  introducedToday: [],
  reviewedToday: [],
});

describe("currentLesson", () => {
  it("is the lesson of the first unstudied item", () => {
    expect(currentLesson(content, { startWeek: 1, startDay: 1 }, seen("a"), EMPTY_SNAPSHOT)).toEqual({ week: 1, day: 2 });
  });

  it("starts at the learner's start point", () => {
    expect(currentLesson(content, { startWeek: 2, startDay: 1 }, EMPTY_SNAPSHOT, EMPTY_SNAPSHOT)).toEqual({ week: 2, day: 1 });
  });

  it("goes back to skipped lessons once the rest is done", () => {
    expect(currentLesson(content, { startWeek: 2, startDay: 1 }, seen("c"), EMPTY_SNAPSHOT)).toEqual({ week: 1, day: 1 });
  });
});

describe("computeToday", () => {
  it("offers new cards from the plan and counts due reviews", () => {
    const view = computeToday({ content, plan: { startWeek: 1, startDay: 1 }, dailyNewLimit: 10, kanji: EMPTY_SNAPSHOT, goi: EMPTY_SNAPSHOT, now });
    expect(view.kanjiIds).toEqual(["a", "b", "c"]);
    expect(view.summary.kanji).toEqual({ due: 0, new: 3 });
  });
});

describe("durationParts", () => {
  it.each([
    [30_000, "time.m", 1],
    [10 * 60_000, "time.m", 10],
    [5 * 3_600_000, "time.h", 5],
    [4 * 86_400_000, "time.d", 4],
    [90 * 86_400_000, "time.mo", 3],
    [23.9 * 3_600_000, "time.d", 1],
    [59.7 * 60_000, "time.h", 1],
  ])("%d ms → %s %d", (ms, key, n) => {
    expect(durationParts(ms)).toEqual({ key, n });
  });
});
