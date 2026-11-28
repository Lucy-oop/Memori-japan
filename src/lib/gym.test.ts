import { describe, expect, it } from "vitest";
import { FLASHCARD_SIZES, isUnlocked, lessonItems, lessonStatus, pickScope, weekItems, type GymItem, type Signals } from "./gym";
import { lessonIndex, nextLesson, parsePlan, trackCheckpoint } from "./profile";

// 4 items per lesson day across N3 W1–W3 (days 1–6), plus a few N4 items.
const items: GymItem[] = [];
for (let w = 1; w <= 3; w++)
  for (let d = 1; d <= 6; d++) for (let k = 0; k < 4; k++) items.push({ id: `n3-${w}-${d}-${k}`, level: "N3", week: w, day: d });
for (let k = 0; k < 6; k++) items.push({ id: `n4-${k}`, level: "N4", week: 1, day: 1 });
const cp = { week: 2, day: 6 };

const fresh: Signals = { seen: false, due: false, weak: false, lastSeen: null };
function signalsFrom(map: Record<string, Partial<Signals>>) {
  return (id: string): Signals => ({ ...fresh, ...map[id] });
}
const seenAll = (pred: (i: GymItem) => boolean, extra: Partial<Signals> = {}) =>
  Object.fromEntries(items.filter(pred).map((i) => [i.id, { seen: true, lastSeen: "2026-11-01T00:00:00Z", ...extra }]));

const base = { items, level: "N3" as const, checkpoint: cp, sizes: FLASHCARD_SIZES, seed: "2026-11-29" };

describe("profile checkpoints", () => {
  it("falls back from track to shared checkpoint to start point", () => {
    expect(trackCheckpoint({ startWeek: 1, startDay: 3 }, "goi")).toEqual({ week: 1, day: 3 });
    const plan = { startWeek: 1, startDay: 1, checkpoint: { week: 2, day: 6 }, tracks: { kanji: { week: 3, day: 2 } } };
    expect(trackCheckpoint(plan, "goi")).toEqual({ week: 2, day: 6 });
    expect(trackCheckpoint(plan, "kanji")).toEqual({ week: 3, day: 2 });
  });
  it("parses checkpoints from the demo cookie and drops bad ones", () => {
    expect(parsePlan({ startWeek: 1, startDay: 1, checkpoint: { week: 2, day: 7 }, tracks: { goi: { week: 9, day: 1 } } })).toEqual({
      startWeek: 1, startDay: 1, checkpoint: { week: 2, day: 7 },
    });
  });
  it("orders and steps lessons", () => {
    expect(lessonIndex({ week: 2, day: 6 })).toBe(13);
    expect(nextLesson({ week: 2, day: 7 })).toEqual({ week: 3, day: 1 });
    expect(nextLesson({ week: 6, day: 7 })).toBeNull();
  });
});

describe("unlocking", () => {
  it("unlocks easier levels and the current level up to the checkpoint", () => {
    expect(isUnlocked({ id: "a", level: "N4", week: 6, day: 6 }, "N3", cp)).toBe(true);
    expect(isUnlocked({ id: "b", level: "N3", week: 2, day: 6 }, "N3", cp)).toBe(true);
    expect(isUnlocked({ id: "c", level: "N3", week: 3, day: 1 }, "N3", cp)).toBe(false);
    expect(isUnlocked({ id: "d", level: "N2", week: 1, day: 1 }, "N3", cp)).toBe(false);
    expect(isUnlocked({ id: "u", level: "N3", week: 0, day: 0 }, "N3", cp)).toBe(true);
  });
  it("treats Day 7 as the week's review", () => {
    expect(lessonItems(items, "N3", { week: 2, day: 7 })).toHaveLength(24);
    expect(weekItems(items, "N3", cp)).toHaveLength(24);
    expect(lessonItems(items, "N3", cp)).toHaveLength(4);
  });
});

describe("scopes", () => {
  it("today: the whole checkpoint lesson, due first, ignoring the new-card limit", () => {
    const sig = signalsFrom({ "n3-2-6-2": { seen: true, due: true, lastSeen: "2026-11-20T00:00:00Z" } });
    const ids = pickScope({ ...base, scope: "today", signals: sig, newAllowance: 0 });
    expect(ids).toHaveLength(4);
    expect(ids[0]).toBe("n3-2-6-2");
  });

  it("week: respects the new-card allowance", () => {
    const ids = pickScope({ ...base, scope: "week", signals: signalsFrom({}), newAllowance: 5 });
    expect(ids).toHaveLength(5);
    expect(ids.every((id) => id.startsWith("n3-2-"))).toBe(true);
  });

  it("mix: 20 cards, ~55/30/15, never past the checkpoint, deterministic", () => {
    const map = {
      ...seenAll((i) => i.level === "N3" && i.week === 2), // recent-ish, studied
      ...seenAll((i) => i.level === "N3" && i.week === 1 && i.day <= 3, { due: true }), // due
      ...seenAll((i) => i.level === "N4"), // rust
    };
    const sig = signalsFrom(map);
    const ids = pickScope({ ...base, scope: "mix", signals: sig, newAllowance: 4 });
    expect(ids).toHaveLength(20);
    expect(new Set(ids).size).toBe(20);
    expect(ids.some((id) => id.startsWith("n3-3-"))).toBe(false); // locked
    const due = ids.filter((id) => sig(id).due).length;
    const rust = ids.filter((id) => id.startsWith("n4-")).length;
    expect(due).toBeGreaterThanOrEqual(6);
    expect(rust).toBeGreaterThanOrEqual(3);
    expect(ids.filter((id) => !sig(id).seen).length).toBeLessThanOrEqual(4); // new-card limit
    expect(pickScope({ ...base, scope: "mix", signals: sig, newAllowance: 4 })).toEqual(ids);
  });

  it("mix: hands unfilled slots on to other buckets", () => {
    const sig = signalsFrom(seenAll((i) => i.level === "N3" && lessonIndex(i) <= 13));
    expect(pickScope({ ...base, scope: "mix", signals: sig, newAllowance: 0 })).toHaveLength(20);
  });

  it("sprint: no new cards when there's enough to review", () => {
    const sig = signalsFrom(seenAll((i) => i.level === "N3" && i.week === 1));
    const ids = pickScope({ ...base, scope: "sprint", signals: sig, newAllowance: 10 });
    expect(ids).toHaveLength(10);
    expect(ids.every((id) => sig(id).seen)).toBe(true);
  });

  it("sprint: on day 1, fills with unseen unlocked cards so it's never empty", () => {
    const sig = signalsFrom({ "n3-2-6-0": { seen: true, lastSeen: "2026-11-28T00:00:00Z" } });
    const ids = pickScope({ ...base, scope: "sprint", signals: sig, newAllowance: 0 });
    expect(ids).toHaveLength(10);
    expect(ids[0]).toBe("n3-2-6-0");
    expect(ids.slice(1).every((id) => !sig(id).seen)).toBe(true);
  });
});


describe("lessonStatus", () => {
  it("counts the checkpoint lesson per track and unlocked due reviews", () => {
    const sig = signalsFrom({
      "n3-2-6-0": { seen: true },
      "n3-1-1-0": { seen: true, due: true },
      "n3-3-1-0": { seen: true, due: true }, // past the checkpoint: not counted
    });
    const s = lessonStatus({ level: "N3", checkpoints: { goi: cp }, pools: { goi: items }, signals: { goi: sig } });
    expect(s.goi).toEqual({ checkpoint: cp, total: 4, done: 1, due: 1 });
  });
});
