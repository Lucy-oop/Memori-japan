import { describe, expect, it } from "vitest";
import {
  decodeDemoProfile,
  demoStateFromOnboarding,
  encodeDemoState,
  makeProfile,
  parseDemoState,
  parseOnboarding,
} from "./profile";

const valid = { targetLevel: "N3", startWeek: 2, startDay: 5, dailyNewLimit: 20 };

describe("parseOnboarding", () => {
  it("accepts valid input", () => {
    expect(parseOnboarding(valid)).toEqual(valid);
  });

  it.each([
    ["unknown level", { ...valid, targetLevel: "N1" }],
    ["week out of range", { ...valid, startWeek: 7 }],
    ["day out of range", { ...valid, startDay: 0 }],
    ["fractional week", { ...valid, startWeek: 1.5 }],
    ["day as string", { ...valid, startDay: "3" }],
    ["unlisted daily limit", { ...valid, dailyNewLimit: 25 }],
  ])("rejects %s", (_, input) => {
    expect(parseOnboarding(input)).toBeNull();
  });

  it("rejects non-objects", () => {
    expect(parseOnboarding(null)).toBeNull();
    expect(parseOnboarding("N3")).toBeNull();
  });
});

describe("profiles with per-level plans", () => {
  it("takes the start point from the active level's plan", () => {
    const p = makeProfile({
      displayName: null, targetLevel: "N5", dailyNewLimit: 10, onboarded: true,
      plans: { N3: { startWeek: 2, startDay: 3 }, N5: { startWeek: 4, startDay: 1 } },
    });
    expect([p.startWeek, p.startDay]).toEqual([4, 1]);
  });
});

describe("demo profile cookie", () => {
  it("round-trips onboarding choices", () => {
    const state = demoStateFromOnboarding(parseOnboarding(valid)!);
    const p = decodeDemoProfile(encodeDemoState(state), "Demo");
    expect(p).toMatchObject({ targetLevel: "N3", startWeek: 2, startDay: 5, dailyNewLimit: 20, onboarded: true });
    expect(p.plans).toEqual({ N3: { startWeek: 2, startDay: 5, checkpoint: { week: 2, day: 5 } } });
  });

  it("keeps plans for several levels", () => {
    const state = { targetLevel: "N5", dailyNewLimit: 10, plans: { N3: { startWeek: 2, startDay: 5 }, N5: { startWeek: 1, startDay: 1 } } };
    expect(parseDemoState(state)).toEqual(state);
  });

  it("reads cookies written before per-level plans", () => {
    expect(decodeDemoProfile(JSON.stringify(valid), "Demo").plans).toEqual({ N3: { startWeek: 2, startDay: 5, checkpoint: { week: 2, day: 5 } } });
  });

  it("falls back to an un-onboarded profile on missing or tampered cookies", () => {
    expect(decodeDemoProfile(undefined, "Demo").onboarded).toBe(false);
    expect(decodeDemoProfile("{not json", "Demo").onboarded).toBe(false);
    expect(decodeDemoProfile(JSON.stringify({ ...valid, startWeek: 99 }), "Demo").onboarded).toBe(false);
    expect(decodeDemoProfile(JSON.stringify({ targetLevel: "N5", dailyNewLimit: 10, plans: { N3: { startWeek: 1, startDay: 1 } } }), "Demo").onboarded).toBe(false);
  });
});
