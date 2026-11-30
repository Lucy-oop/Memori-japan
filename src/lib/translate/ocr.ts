// Study Lens, $0 pipeline: read Japanese from a photo in the browser.
// tesseract.js (and its ~2 MB Japanese model) loads only when the learner
// asks to read a photo, so it never weighs on the rest of the app.

import { MAX_TEXT } from "./types";

const JA = /[぀-ヿ一-龯々]/g;

/**
 * Tidy Tesseract output:
 * - take out the spaces it puts between Japanese characters;
 * - drop stray Latin bits inside Japanese lines (yy, zo, l, |);
 * - drop runs of look-alike noise (ロロ, ーー, ||, __);
 * - drop lines with fewer than 2 Japanese characters (margins, page numbers, smudges).
 */
export function cleanOcr(raw: string): string {
  const lines = raw
    .replace(/(?<=[぀-ヿ一-龯々ー、。「」！？（）・])[ \t\u3000]+(?=[぀-ヿ一-龯々ー、。「」！？（）・])/g, "")
    .split(/\n/)
    .map((line) =>
      line
        .replace(/(?<=[぀-ヿ一-龯々、。])\s*\b[A-Za-z]{1,3}\b\s*(?=[぀-ヿ一-龯々、。]|$)/g, "")
        .replace(/(?<=^|[぀-ヿ一-龯々、。]\s?)[A-Za-z]{1,3}\s+(?=[぀-ヿ一-龯々])/g, "")
        .replace(/([ロ口ー一|｜_~^`'"])\1+/g, "")
        .replace(/[|｜_~^`]/g, "")
        .replace(/\s{2,}/g, " ")
        .trim(),
    )
    .filter((line) => (line.match(JA)?.length ?? 0) >= 2);
  return lines.join("\n").slice(0, MAX_TEXT);
}

export async function readJapanese(image: string | HTMLCanvasElement, onProgress: (p: number) => void): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("jpn", 1, {
    logger: (m: { status: string; progress: number }) => {
      if (m.status === "recognizing text") onProgress(m.progress);
    },
  });
  try {
    const { data } = await worker.recognize(image);
    return cleanOcr(data.text);
  } finally {
    await worker.terminate();
  }
}
