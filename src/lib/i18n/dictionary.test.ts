import { describe, expect, it } from "vitest";
import { dictionaries, isLocale } from "./dictionary";

describe("dictionary", () => {
  it("has a non-empty Burmese string for every English key", () => {
    for (const key of Object.keys(dictionaries.en) as (keyof typeof dictionaries.en)[]) {
      expect(dictionaries.my[key]?.trim(), key).toBeTruthy();
    }
  });

  it("only accepts known locales", () => {
    expect(isLocale("my")).toBe(true);
    expect(isLocale("ja")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});
