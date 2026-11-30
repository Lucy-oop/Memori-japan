import { describe, expect, it } from "vitest";
import { cleanOcr } from "./ocr";
import { clampCrop, dragCrop, levelsTable, ocrScale, toGray } from "./ocrPrep";

describe("cleanOcr", () => {
  it("keeps clean Japanese and removes Tesseract's spaces", () => {
    expect(cleanOcr("駐 車 場 に 車 を\n\n止 め な い で く だ さ い 。 ")).toBe("駐車場に車を\n止めないでください。");
  });
  it("drops stray Latin noise, junk runs and lines without real Japanese", () => {
    const raw = "yy 雨 が 降っ て いる の で 、\n| zo\nロロ 早 め に 帰り ます 。 l\n— 12 —\n__";
    expect(cleanOcr(raw)).toBe("雨が降っているので、\n早めに帰ります。");
  });
  it("keeps real words that contain ロ or 口", () => {
    expect(cleanOcr("入口 で 待っ て い ます 。")).toBe("入口で待っています。");
  });
});

describe("crop + preprocessing maths", () => {
  it("keeps the crop inside the image with a minimum size", () => {
    expect(clampCrop({ x: 0.9, y: -0.2, w: 0.5, h: 0.01 })).toEqual({ x: 0.5, y: 0, w: 0.5, h: 0.08 });
  });
  it("upscales small crops and downscales huge ones", () => {
    expect(ocrScale(700)).toBeCloseTo(2);
    expect(ocrScale(1400)).toBe(1);
    expect(ocrScale(3200)).toBe(0.5);
  });
  it("stretches grey paper and dark ink to near white and black", () => {
    const rgba = new Uint8ClampedArray(400 * 4);
    for (let i = 0; i < 400; i++) {
      const v = i < 40 ? 70 : 170; // 10% ink at 70, paper at 170
      rgba.set([v, v, v, 255], i * 4);
    }
    const gray = toGray(rgba);
    const lut = levelsTable(gray);
    expect(lut[70]).toBeLessThan(20);
    expect(lut[170]).toBeGreaterThan(235);
  });
});

describe("dragCrop", () => {
  const c = { x: 0.1, y: 0.3, w: 0.8, h: 0.3 };
  it("moves the frame and stops at the edges", () => {
    const m = dragCrop(c, "move", 0.5, 0);
    expect([m.x, m.y, m.w, m.h].map((v) => Math.round(v * 1000) / 1000)).toEqual([0.2, 0.3, 0.8, 0.3]);
  });
  it("resizes from a corner, keeping the opposite corner fixed", () => {
    const r = dragCrop(c, "nw", 0.05, 0.1);
    expect(r.x).toBeCloseTo(0.15);
    expect(r.y).toBeCloseTo(0.4);
    expect(r.x + r.w).toBeCloseTo(0.9);
    expect(r.y + r.h).toBeCloseTo(0.6);
  });
  it("never shrinks below the minimum", () => {
    expect(dragCrop(c, "s", 0, -0.9).h).toBeCloseTo(0.08);
  });
});
