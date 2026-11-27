import { describe, expect, it } from "vitest";
import { dictionaries, isLocale, translate } from "./dictionary";

describe("dictionary", () => {
  it("has a non-empty Burmese string for every English key", () => {
    for (const key of Object.keys(dictionaries.en) as (keyof typeof dictionaries.en)[]) {
      expect(dictionaries.my[key]?.trim(), key).toBeTruthy();
    }
  });

  it("keeps the same placeholders in both languages", () => {
    const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    for (const key of Object.keys(dictionaries.en) as (keyof typeof dictionaries.en)[]) {
      expect(placeholders(dictionaries.my[key]), key).toBe(placeholders(dictionaries.en[key]));
    }
  });

  it("fills placeholders", () => {
    expect(translate("en", "plan.weekDay", { w: 2, d: 5 })).toBe("Week 2 · Day 5");
    expect(translate("my", "home.dailyLimit", { n: 20 })).toContain("20");
  });

  it("only accepts known locales", () => {
    expect(isLocale("my")).toBe(true);
    expect(isLocale("ja")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});
