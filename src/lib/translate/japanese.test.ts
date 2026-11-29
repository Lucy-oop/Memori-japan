import { describe, expect, it } from "vitest";
import { alignReading, candidates, segmentsFor, sentenceAt, tokenize } from "./japanese";

describe("alignReading", () => {
  it("puts the reading on the kanji and leaves okurigana plain", () => {
    expect(alignReading("止め", "トメ")).toEqual([{ text: "止", reading: "と" }, { text: "め", reading: "" }]);
    expect(alignReading("申し込む", "モウシコム")).toEqual([
      { text: "申", reading: "もう" },
      { text: "し", reading: "" },
      { text: "込", reading: "こ" },
      { text: "む", reading: "" },
    ]);
    expect(alignReading("ゲーム", "ゲーム")).toEqual([{ text: "ゲーム", reading: "" }]);
  });
});

describe("kuromojin analysis", () => {
  it("builds furigana segments that join back to the text", async () => {
    const text = "駐車場に車を止めてはいけません。";
    const segs = segmentsFor(await tokenize(text));
    expect(segs.map((s) => s.text).join("")).toBe(text);
    expect(segs.slice(0, 2)).toEqual([{ text: "駐車", reading: "ちゅうしゃ" }, { text: "場", reading: "じょう" }]);
    expect(segs).toContainEqual({ text: "止", reading: "と" });
  }, 30000);

  it("picks content words in dictionary form with their readings", async () => {
    const text = "弟は勉強しないで、ゲームをしてばかりいる。";
    const c = await candidates(await tokenize(text));
    expect(c.map((x) => [x.word, x.reading, x.pos])).toEqual([
      ["弟", "おとうと", "noun"],
      ["勉強", "べんきょう", "suru-verb"],
      ["ゲーム", "げーむ", "noun"],
    ]);
    const p = await candidates(await tokenize("駐車場に車を止めてはいけません。"));
    expect(p.map((x) => [x.word, x.reading])).toEqual([["駐車場", "ちゅうしゃじょう"], ["車", "くるま"], ["止める", "とめる"]]);
    const v = await candidates(await tokenize("毎日、駅まで歩きました。"));
    expect(v.map((x) => x.word)).toEqual(["毎日", "駅", "歩く"]);
    expect(v.find((x) => x.word === "歩く")?.reading).toBe("あるく");
  }, 30000);

  it("fixes IPADIC readings learners would trip on", async () => {
    const segs = segmentsFor(await tokenize("日本にいる間に、寿司を食べたい。"));
    expect(segs).toContainEqual({ text: "日本", reading: "にほん" });
    expect(segs).toContainEqual({ text: "間", reading: "あいだ" });
    expect(segmentsFor(await tokenize("間に合う"))[0]).toEqual({ text: "間", reading: "ま" });
  }, 30000);

  it("finds the sentence around a word", () => {
    expect(sentenceAt("雨だ。傘を持って行こう。", 4)).toBe("傘を持って行こう。");
  });
});
