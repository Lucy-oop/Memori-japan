import { describe, expect, it } from "vitest";
import lock from "./id-lock.json";
import retired from "./retired-ids.json";
import { collectIds, diffLock, type IdLock } from "./idLock";
import { AVAILABLE_LEVELS, loadLevel } from "./index";

describe("id lock", async () => {
  const current = collectIds(await Promise.all(AVAILABLE_LEVELS.map((l) => loadLevel(l))));
  const gone = new Set(retired.ids);
  const diff = diffLock(lock as IdLock, current);
  // Deliberately retired ids (retired-ids.json) may leave; nothing else may.
  const removed = diff.removed.filter((id) => !gone.has(id));
  const { unlocked } = diff;

  it("keeps every shipped id (learners' progress is stored by id)", () => {
    expect(removed, "a locked id disappeared: restore it, never delete or rename a shipped id").toEqual([]);
  });

  it("never reuses a retired id", () => {
    const all = new Set(Object.values(current).flatMap((g) => Object.values(g).flat()));
    expect(retired.ids.filter((id) => all.has(id))).toEqual([]);
  });

  it("has every new id locked", () => {
    expect(unlocked, "new ids: run `npm run ids:lock` and commit src/content/id-lock.json").toEqual([]);
  });

  it("refuses to treat a removal as a new id", () => {
    const fake: IdLock = { N3: { kanji: ["a", "b"], goi: [], grammar: [], questions: [], sakubun: [], confusables: [] } };
    expect(diffLock(fake, { N3: { ...fake.N3, kanji: ["b", "c"] } })).toEqual({ removed: ["a"], unlocked: ["c"] });
  });
});
