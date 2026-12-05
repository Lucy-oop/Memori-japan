import { describe, expect, it } from "vitest";
import { loadLevel } from "@/content";
import { confusablesFor } from "./confusables";

const MYANMAR = /[က-႟]/;

describe("N3 confusables", async () => {
  const n3 = await loadLevel("N3");
  const notes = n3.confusables ?? [];

  it("has the 23 agreed notes with unique ids", () => {
    expect(notes).toHaveLength(23);
    expect(new Set(notes.map((c) => c.id)).size).toBe(23);
  });

  it("names only real deck items, at least one per note, in both languages", () => {
    const ids = new Set([...n3.kanji.map((x) => x.id), ...n3.goi.map((x) => x.id), ...n3.grammar.map((x) => x.id)]);
    for (const c of notes) {
      expect(c.items.length, c.id).toBeGreaterThanOrEqual(2);
      const deck = c.items.filter((r) => "id" in r);
      expect(deck.length, c.id).toBeGreaterThanOrEqual(1);
      for (const r of deck) expect(ids.has((r as { id: string }).id), `${c.id}: ${(r as { id: string }).id}`).toBe(true);
      expect(MYANMAR.test(c.noteMy) && c.noteEn.trim().length > 0, c.id).toBe(true);
    }
  });

  it("stays selective: no item carries more than two notes", () => {
    const count = new Map<string, number>();
    for (const c of notes) for (const r of c.items) if ("id" in r) count.set(r.id, (count.get(r.id) ?? 0) + 1);
    expect([...count].filter(([, n]) => n > 2)).toEqual([]);
  });

  it("shows the other items, not this one or its twin in the other deck", () => {
    const [note] = confusablesFor(n3, "n3-k-kiken");
    expect(note.others.map((o) => o.label)).toEqual(["試験", "経験", "検索"]);
    const [okage] = confusablesFor(n3, "n3-g-okage-de");
    expect(okage.others.map((o) => o.label)).toEqual(["〜せいで"]);
    expect(confusablesFor(n3, "n3-g-hazu-ga-nai")[0].others.map((o) => o.kind)).toEqual(["grammar", "grammar"]); // はずだ and わけがない (now a deck item)
    expect(confusablesFor(n3, "n3-v-gaishoku")).toEqual([]);
  });
});
