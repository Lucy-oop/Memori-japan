import { describe, expect, it } from "vitest";
import type { LevelContent } from "@/content/types";
import { N3_GOI } from "@/content/n3/goi";
import { N3_GRAMMAR } from "@/content/n3/grammar";
import { N3_KANJI } from "@/content/n3/kanji";
import { applyResult } from "@/lib/grammar/progress";
import { EMPTY_SNAPSHOT, type ProgressSnapshot } from "@/lib/progress/types";
import type { StoredCard } from "@/lib/srs/scheduler";
import { buildMistakes, practiceGroups } from "./mistakesList";

const content: LevelContent = { level: "N3", kanji: N3_KANJI, goi: N3_GOI, grammar: N3_GRAMMAR };
const day = (n: number) => new Date(2026, 10, n, 10, 0, 0);
const today = "2026-11-05";

function snap(id: string, misses: number, lastStepOn: string, streak = 0): ProgressSnapshot {
  const card = { cardId: id, mistake: { inMistakes: true, streak, misses, lastStepOn } } as StoredCard;
  return { ...EMPTY_SNAPSHOT, states: { [id]: card } };
}

describe("buildMistakes", () => {
  it("lists every track, flags leeches and today's items, sorts ready first", () => {
    const q = N3_GRAMMAR[0].questions[0];
    const s = N3_GRAMMAR[0].sakubun[0];
    const grammar = {
      [q.id]: applyResult(null, q.id, "mc", "wrong", day(5)), // missed today → not ready
      [s.id]: applyResult(null, s.id, "sakubun", "wrong", day(1)),
    };
    const list = buildMistakes({
      contents: [content],
      kanji: snap(N3_KANJI[0].id, 1, "2026-11-01", 1),
      goi: snap(N3_GOI[0].id, 5, "2026-11-02"),
      grammar,
      now: day(5),
    });
    expect(list.map((e) => e.kind)).toEqual(["kanji", "goi", "sakubun", "mc"]);
    expect(list.find((e) => e.kind === "goi")?.leech).toBe(true);
    expect(list.find((e) => e.kind === "kanji")?.leech).toBe(false);
    expect(list.find((e) => e.kind === "mc")).toMatchObject({ ready: false, lastStepOn: today });
  });

  it("groups practice in Kanji → Goi → Quiz → 作文 order", () => {
    const list = buildMistakes({
      contents: [content],
      kanji: snap(N3_KANJI[0].id, 1, "2026-11-01"),
      goi: snap(N3_GOI[0].id, 1, "2026-11-01"),
      grammar: {},
      now: day(5),
    });
    expect(practiceGroups(list).map((g) => g.kind)).toEqual(["kanji", "goi"]);
  });
});
