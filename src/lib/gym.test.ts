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

  it("mix: 20 cards, 30/30/40 (all older from N4 when it's the only easier level), never past the checkpoint, deterministic", () => {
    const map = {
      ...seenAll((i) => i.level === "N3" && i.week === 2), // recent-ish, studied
      ...seenAll((i) => i.level === "N3" && i.week === 1 && i.day <= 3, { due: true }), // due
    };
    const sig = signalsFrom(map);
    const ids = pickScope({ ...base, scope: "mix", signals: sig, newAllowance: 4 });
    expect(ids).toHaveLength(20);
    expect(new Set(ids).size).toBe(20);
    expect(ids.some((id) => id.startsWith("n3-3-"))).toBe(false); // locked
    expect(ids.filter((id) => sig(id).due).length).toBeGreaterThanOrEqual(6);
    expect(ids.filter((id) => id.startsWith("n4-")).length).toBe(6); // only 6 N4 items exist; the rest hand on
    expect(ids.filter((id) => !sig(id).seen && id.startsWith("n3-")).length).toBeLessThanOrEqual(4); // new-card limit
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


// Three full levels for the 30/30/40 split: N5 and N4 W1–W6, N3 W1–W3.
function levelPool(level: "N5" | "N4" | "N3", weeks: number): GymItem[] {
  const out: GymItem[] = [];
  for (let w = 1; w <= weeks; w++)
    for (let d = 1; d <= 6; d++) for (let k = 0; k < 4; k++) out.push({ id: `${level.toLowerCase()}-${w}-${d}-${k}`, level, week: w, day: d });
  return out;
}
const three = [...levelPool("N5", 6), ...levelPool("N4", 6), ...levelPool("N3", 3)];
const seenIn = (pool: GymItem[], pred: (i: GymItem) => boolean, extra: Partial<Signals> = {}) =>
  Object.fromEntries(pool.filter(pred).map((i) => [i.id, { seen: true, lastSeen: "2026-11-01T00:00:00Z", ...extra }]));
const count = (ids: string[], prefix: string) => ids.filter((id) => id.startsWith(prefix)).length;

describe("cumulative mix 30 / 30 / 40", () => {
  const sig = signalsFrom({
    ...seenIn(three, (i) => i.level !== "N3"), // easier levels all studied
    ...seenIn(three, (i) => i.level === "N3" && i.week === 2),
    ...seenIn(three, (i) => i.level === "N3" && i.week === 1, { due: true }),
  });

  it("N3: ~25% N4 + ~15% N5 older, 30% recent, 30% due", () => {
    const ids = pickScope({ ...base, items: three, scope: "mix", signals: sig, newAllowance: 4 });
    expect(ids).toHaveLength(20);
    expect(count(ids, "n4-")).toBe(5);
    expect(count(ids, "n5-")).toBe(3);
    expect(count(ids, "n3-")).toBe(12);
    expect(ids.filter((id) => sig(id).due).length).toBe(6);
  });

  it("N4: all of the older 40% from N5", () => {
    const n4Only = three.filter((i) => i.level !== "N3");
    const ids = pickScope({ ...base, items: n4Only, level: "N4", scope: "mix", signals: sig, newAllowance: 4 });
    expect(ids).toHaveLength(20);
    expect(count(ids, "n5-")).toBe(8);
  });

  it("N5: no easier level, so the older share rolls into recent and due", () => {
    const n5 = levelPool("N5", 6);
    const s5 = signalsFrom({
      ...seenIn(n5, (i) => i.week === 2 && i.day >= 3),
      ...seenIn(n5, (i) => i.week === 1, { due: true }),
    });
    const ids = pickScope({ ...base, items: n5, level: "N5", scope: "mix", signals: s5, newAllowance: 4 });
    expect(ids).toHaveLength(20);
    expect(ids.filter((id) => s5(id).due).length).toBe(10);
    expect(ids.every((id) => id.startsWith("n5-"))).toBe(true);
  });

  it("grammar size (10): 3 recent, 3 due, 3 N4 + 1 N5", () => {
    const ids = pickScope({ ...base, items: three, scope: "mix", signals: sig, newAllowance: 10, sizes: { week: 12, mix: 10, sprint: 5 } });
    expect(ids).toHaveLength(10);
    expect(count(ids, "n4-")).toBe(3);
    expect(count(ids, "n5-")).toBe(1);
  });
});

describe("random mix · all levels", () => {
  const sig = signalsFrom(seenIn(three, (i) => i.level !== "N3" || lessonIndex(i) <= 13));

  it("draws an equal share from every unlocked level, never past the checkpoint", () => {
    const ids = pickScope({ ...base, items: three, scope: "random", signals: sig, newAllowance: 0 });
    expect(ids).toHaveLength(20);
    expect(new Set(ids).size).toBe(20);
    for (const p of ["n5-", "n4-", "n3-"]) expect(count(ids, p)).toBeGreaterThanOrEqual(6);
    expect(ids.some((id) => id.startsWith("n3-3-"))).toBe(false);
  });

  it("only offers the learner's level and easier ones, minus archived cards", () => {
    const archived = new Set(levelPool("N5", 6).slice(0, 100).map((i) => i.id));
    const items = three.filter((i) => !archived.has(i.id));
    const ids = pickScope({ ...base, items, level: "N4", checkpoint: { week: 6, day: 7 }, scope: "random", signals: sig, newAllowance: 0 });
    expect(ids).toHaveLength(20);
    expect(ids.some((id) => id.startsWith("n3-") || archived.has(id))).toBe(false);
    expect(count(ids, "n5-")).toBe(10);
  });

  it("differs by seed", () => {
    const a = pickScope({ ...base, items: three, scope: "random", signals: sig, newAllowance: 0, seed: "1" });
    const b = pickScope({ ...base, items: three, scope: "random", signals: sig, newAllowance: 0, seed: "2" });
    expect(a).not.toEqual(b);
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

describe("grammar: no repeats and a capped lesson", () => {
  // Two patterns on N3 W1D1, 8 questions each.
  const qs: GymItem[] = [];
  for (const p of ["a", "b"]) for (let k = 1; k <= 8; k++) qs.push({ id: `n3-g-${p}-q${k}`, level: "N3", week: 1, day: 1 });
  const now = new Date("2026-12-05T12:00:00Z");
  const opts = { level: "N3" as const, checkpoint: { week: 1, day: 1 }, seed: "x", sizes: { week: 12, mix: 10, sprint: 5, today: 12 }, newAllowance: 10 };
  const groupOf = (id: string) => id.replace(/-q\d+$/, "");

  it("today: capped at 12 and interleaved so both patterns show", () => {
    const ids = pickScope({ ...opts, items: qs, scope: "today", signals: signalsFrom({}), groupOf });
    expect(ids).toHaveLength(12);
    expect(ids.filter((id) => id.includes("-a-")).length).toBe(6);
    expect(ids.slice(0, 2).map(groupOf).sort()).toEqual(["n3-g-a", "n3-g-b"]);
  });

  it("skips questions answered in the last 14 days while others remain", () => {
    const recent = Object.fromEntries(qs.slice(0, 4).map((q) => [q.id, { seen: true, lastSeen: "2026-12-03T00:00:00Z" }]));
    const old = Object.fromEntries(qs.slice(4, 8).map((q) => [q.id, { seen: true, lastSeen: "2026-11-01T00:00:00Z" }]));
    const sig = signalsFrom({ ...recent, ...old });
    const ids = pickScope({ ...opts, items: qs, scope: "mix", signals: sig, avoidRecent: { days: 14, now } });
    expect(ids).toHaveLength(10);
    expect(ids.some((id) => recent[id])).toBe(false);
  });

  it("tops up with the least recent ones when everything was seen lately", () => {
    const all = Object.fromEntries(qs.map((q, i) => [q.id, { seen: true, lastSeen: `2026-12-0${(i % 4) + 1}T00:00:00Z` }]));
    const sig = signalsFrom(all);
    const ids = pickScope({ ...opts, items: qs, scope: "today", signals: sig, avoidRecent: { days: 14, now }, groupOf });
    expect(ids).toHaveLength(12);
    expect(new Set(ids).size).toBe(12);
  });
});

describe("flashcards: cover everything before repeating", () => {
  const pool: GymItem[] = [];
  for (const lv of ["N5", "N4", "N3"] as const) for (let k = 0; k < 30; k++) pool.push({ id: `${lv}-${k}`, level: lv, week: 1, day: 1 });
  const now = new Date("2026-12-05T12:00:00Z");
  const opts = { level: "N3" as const, checkpoint: { week: 1, day: 1 }, sizes: FLASHCARD_SIZES, newAllowance: 30, avoidRecent: { days: 14, now } };

  it("random: recently studied cards wait, due ones may come back", () => {
    // Half of every level studied yesterday; two of them are due again.
    const map: Record<string, Partial<Signals>> = {};
    for (const i of pool) if (Number(i.id.split("-")[1]) < 15) map[i.id] = { seen: true, lastSeen: "2026-12-04T00:00:00Z" };
    map["N5-0"] = { ...map["N5-0"], due: true };
    const sig = signalsFrom(map);
    const ids = pickScope({ ...opts, items: pool, scope: "random", signals: sig, seed: "s" });
    expect(ids).toHaveLength(20);
    const recentNotDue = ids.filter((id) => sig(id).seen && !sig(id).due);
    expect(recentNotDue).toEqual([]);
  });

  it("random: never-seen and longest-ago cards come first in each level", () => {
    const map: Record<string, Partial<Signals>> = {};
    pool.forEach((i, n) => (map[i.id] = { seen: true, lastSeen: `2026-1${n % 2 ? "0" : "1"}-01T00:00:00Z` })); // all seen long ago
    const sig = signalsFrom(map);
    const ids = pickScope({ ...opts, items: pool, scope: "random", signals: sig, seed: "t" });
    expect(ids.every((id) => sig(id).lastSeen?.startsWith("2026-10"))).toBe(true); // the older half first
  });
});
