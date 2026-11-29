// Study Lens, $0 pipeline: read Japanese from a photo in the browser.
// tesseract.js (and its ~2 MB Japanese model) loads only when the learner
// asks to read a photo, so it never weighs on the rest of the app.

import { MAX_TEXT } from "./types";

/** Tesseract puts spaces between Japanese characters; take them out. */
export function cleanOcr(raw: string): string {
  return raw
    .replace(/(?<=[぀-ヿ一-龯々ー、。「」！？（）・])[ \t　]+(?=[぀-ヿ一-龯々ー、。「」！？（）・])/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim()
    .slice(0, MAX_TEXT);
}

export async function readJapanese(image: string, onProgress: (p: number) => void): Promise<string> {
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
