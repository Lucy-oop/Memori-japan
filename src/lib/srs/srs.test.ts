import { describe, expect, it } from "vitest";
import { buildQueue, deckCounts, shouldRequeue } from "./queue";
import { fromStored, previewDue, reviewCard, toStored, type StoredCard } from "./scheduler";

const now = new Date("2026-11-27T10:00:00Z");

function stored(cardId: string, dueAt: string, extra: Partial<StoredCard> = {}): StoredCard {
  return {
    cardId, state: 2, scheduleStatus: "review", dueAt, lastReviewAt: "2026-11-20T10:00:00Z",
    stability: 5, stabilityFast: 3, difficulty: 4, scheduledDays: 5, learningStep: 0, reps: 2, lapses: 0,
    ...extra,
  };
}

describe("scheduler", () => {
  it("previews four increasing due dates for a new card", async () => {
    const due = await previewDue(null, "c1", now);
    expect(due[1].getTime()).toBeLessThan(due[3].getTime());
    expect(due[3].getTime()).toBeLessThan(due[4].getTime());
    expect(due[1].getTime() - now.getTime()).toBeLessThanOrEqual(10 * 60 * 1000);
  });

  it("reviews a new card and round-trips through storage", async () => {
    const r = await reviewCard(null, "c1", 3, now);
    expect(r.stateBefore).toBe(0);
    expect(r.card.cardId).toBe("c1");
    expect(r.card.reps).toBe(1);
    const json = JSON.parse(JSON.stringify(r.card)) as StoredCard;
    expect(toStored(fromStored(json))).toEqual(json);
    const later = new Date(new Date(json.dueAt).getTime() + 1000);
    const r2 = await reviewCard(json, "c1", 3, later);
    expect(r2.card.reps).toBe(2);
    expect(new Date(r2.card.dueAt).getTime()).toBeGreaterThan(new Date(json.dueAt).getTime());
  });

  it("brings a lapsed card back within minutes", async () => {
    const r = await reviewCard(null, "c1", 1, now);
    expect(shouldRequeue(r.card.dueAt, now)).toBe(true);
  });
});

describe("buildQueue", () => {
  const ids = ["a", "b", "c", "d", "e"];

  it("puts due reviews first (oldest first), then new cards in plan order", () => {
    const states = {
      b: stored("b", "2026-11-27T09:00:00Z"),
      d: stored("d", "2026-11-26T09:00:00Z"),
      c: stored("c", "2026-12-05T09:00:00Z"), // not due
    };
    const q = buildQueue({ orderedIds: ids, states, now, newAllowance: 2 });
    expect(q).toEqual([
      { cardId: "d", isNew: false },
      { cardId: "b", isNew: false },
      { cardId: "a", isNew: true },
      { cardId: "e", isNew: true },
    ]);
  });

  it("respects a zero or negative allowance and ignores other decks", () => {
    const states = { x: stored("x", "2026-11-26T09:00:00Z") };
    expect(buildQueue({ orderedIds: ids, states, now, newAllowance: -3 })).toEqual([]);
  });

  it("skips suspended cards", () => {
    const states = { a: stored("a", "2026-11-26T09:00:00Z", { scheduleStatus: "suspended" }) };
    expect(buildQueue({ orderedIds: ["a"], states, now, newAllowance: 5 })).toEqual([]);
  });

  it("counts due and unseen cards", () => {
    const states = { a: stored("a", "2026-11-26T09:00:00Z"), b: stored("b", "2026-12-26T09:00:00Z") };
    expect(deckCounts(ids, states, now)).toEqual({ due: 1, unseen: 3 });
  });
});
