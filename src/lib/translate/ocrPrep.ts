// Study Lens, $0 pipeline: get a photo region ready for Tesseract.
// Crop at full resolution → scale the text to a size Tesseract reads well →
// grayscale → auto-levels (stretch the 2nd–98th percentile to black–white) so
// dark ink stands out from grey textbook paper.

/** Crop box as fractions of the image (0–1). */
export type Crop = { x: number; y: number; w: number; h: number };

export const FULL_IMAGE: Crop = { x: 0, y: 0, w: 1, h: 1 };
/** A centred horizontal band: ready for 1–3 lines of text. */
export const DEFAULT_CROP: Crop = { x: 0.04, y: 0.35, w: 0.92, h: 0.3 };
export const MIN_CROP = 0.08;

/** Keep a crop inside the image and at least MIN_CROP in each direction. */
export function clampCrop(c: Crop): Crop {
  const w = Math.min(1, Math.max(MIN_CROP, c.w));
  const h = Math.min(1, Math.max(MIN_CROP, c.h));
  return { x: Math.min(1 - w, Math.max(0, c.x)), y: Math.min(1 - h, Math.max(0, c.y)), w, h };
}

export type CropHandle = "move" | "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

/** Apply a drag of (dx, dy) — fractions of the image — to the crop, per handle. */
export function dragCrop(start: Crop, handle: CropHandle, dx: number, dy: number): Crop {
  if (handle === "move") return clampCrop({ ...start, x: start.x + dx, y: start.y + dy });
  let { x, y, w, h } = start;
  if (handle.includes("w")) {
    const nx = Math.min(x + w - MIN_CROP, Math.max(0, x + dx));
    w += x - nx;
    x = nx;
  }
  if (handle.includes("e")) w = Math.min(1 - x, Math.max(MIN_CROP, w + dx));
  if (handle.includes("n")) {
    const ny = Math.min(y + h - MIN_CROP, Math.max(0, y + dy));
    h += y - ny;
    y = ny;
  }
  if (handle.includes("s")) h = Math.min(1 - y, Math.max(MIN_CROP, h + dy));
  return clampCrop({ x, y, w, h });
}

/** Output width for OCR: small crops are upscaled, huge ones downscaled. */
export function ocrScale(cropWidthPx: number, min = 1200, max = 1600, target = 1400): number {
  if (cropWidthPx < min) return target / cropWidthPx;
  if (cropWidthPx > max) return max / cropWidthPx;
  return 1;
}

/** Luma (Rec. 601) of RGBA pixels → one byte per pixel. */
export function toGray(rgba: Uint8ClampedArray): Uint8ClampedArray {
  const out = new Uint8ClampedArray(rgba.length / 4);
  for (let i = 0, j = 0; i < rgba.length; i += 4, j++) out[j] = 0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2];
  return out;
}

/** Lookup table stretching the 2nd–98th percentile of `gray` to 0–255. */
export function levelsTable(gray: Uint8ClampedArray, lowPct = 0.02, highPct = 0.98): Uint8ClampedArray {
  const hist = new Uint32Array(256);
  for (const v of gray) hist[v]++;
  const n = gray.length;
  let lo = 0;
  let hi = 255;
  for (let acc = 0, i = 0; i < 256; i++) if ((acc += hist[i]) >= n * lowPct) { lo = i; break; }
  for (let acc = 0, i = 255; i >= 0; i--) if ((acc += hist[i]) >= n * (1 - highPct)) { hi = i; break; }
  if (hi - lo < 32) { lo = Math.max(0, lo - 16); hi = Math.min(255, hi + 16); } // flat image: leave it mostly alone
  const lut = new Uint8ClampedArray(256);
  for (let v = 0; v < 256; v++) lut[v] = ((v - lo) * 255) / (hi - lo);
  return lut;
}

/**
 * Crop `file` to `crop`, scale for OCR, grayscale + auto-levels.
 * Returns the canvas for Tesseract and a small JPEG thumbnail for the UI.
 */
export async function prepareForOcr(file: Blob, crop: Crop): Promise<{ canvas: HTMLCanvasElement; thumb: string }> {
  const { loadBitmap } = await import("./compress");
  const src = await loadBitmap(file as File);
  const sx = Math.round(crop.x * src.width);
  const sy = Math.round(crop.y * src.height);
  const sw = Math.max(1, Math.round(crop.w * src.width));
  const sh = Math.max(1, Math.round(crop.h * src.height));
  const scale = ocrScale(sw);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(sw * scale);
  canvas.height = Math.round(sh * scale);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("canvas");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  if ("close" in src) src.close();

  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const gray = toGray(img.data);
  const lut = levelsTable(gray);
  for (let i = 0, j = 0; j < gray.length; i += 4, j++) {
    const v = lut[gray[j]];
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
  }
  ctx.putImageData(img, 0, 0);

  const t = document.createElement("canvas");
  const ts = Math.min(1, 160 / canvas.width);
  t.width = Math.max(1, Math.round(canvas.width * ts));
  t.height = Math.max(1, Math.round(canvas.height * ts));
  t.getContext("2d")?.drawImage(canvas, 0, 0, t.width, t.height);
  return { canvas, thumb: t.toDataURL("image/jpeg", 0.8) };
}
