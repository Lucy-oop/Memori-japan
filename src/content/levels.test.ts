import { describe, expect, it } from "vitest";
import { AVAILABLE_LEVELS, levelsOf, levelsUpTo } from "./levels";

describe("shipped levels", () => {
  it("ships N5, N4 and N3", () => {
    expect(AVAILABLE_LEVELS).toEqual(["N5", "N4", "N3"]);
  });
  it("loads only a learner's level and easier ones", () => {
    expect(levelsUpTo("N5")).toEqual(["N5"]);
    expect(levelsUpTo("N4")).toEqual(["N5", "N4"]);
    expect(levelsUpTo("N3")).toEqual(["N5", "N4", "N3"]);
    expect(levelsUpTo("N2")).toEqual(["N5", "N4", "N3"]);
  });
  it("finds the levels behind content ids", () => {
    expect(levelsOf(["n4-k-shigoto", "n4-g-ukemi-q1", "n3-v-x", "mine-123"])).toEqual(["N4", "N3"]);
  });
});
