import { describe, expect, it } from "vitest";
import { N3_GRAMMAR } from "@/content/n3/grammar";
import { N3_TESTS } from "@/content/n3/tests";
import { findGrammar, GRAMMAR_MATCHERS } from "./grammarMatch";

describe("grammar matchers", () => {
  it("cover every N3 pattern", () => {
    expect(N3_GRAMMAR.filter((p) => !GRAMMAR_MATCHERS[p.id]).map((p) => p.id)).toEqual([]);
  });

  it("find each pattern in its own example sentences", () => {
    const misses: string[] = [];
    for (const p of N3_GRAMMAR)
      for (const q of [...p.questions, N3_TESTS[p.id]])
        if (!GRAMMAR_MATCHERS[p.id].test(q.full)) misses.push(`${p.id}: ${q.full}`);
    expect(misses).toEqual([]);
  });

  it("avoids the obvious false positives", () => {
    const ids = (s: string) => findGrammar(s, N3_GRAMMAR).map((p) => p.id);
    expect(ids("先生でも分からない。")).not.toContain("n3-g-sei-de");
    expect(ids("泳げるようになった。")).not.toContain("n3-g-you-ni");
    expect(ids("泳げるようになった。")).toContain("n3-g-you-ni-naru");
    expect(ids("食べられないことはない。")).not.toContain("n3-g-koto-wa-nai");
    expect(ids("台風のせいで、電車が止まった。")).toEqual(["n3-g-sei-de"]);
  });
});
