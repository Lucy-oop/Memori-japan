import { describe, expect, it } from "vitest";
import { fold } from "./library";

describe("library search folding", () => {
  it("matches katakana with hiragana, any case and width", () => {
    expect(fold("コウエン")).toBe("こうえん");
    expect(fold("ＰＡＲＫ Lot")).toBe("park lot");
  });
});
