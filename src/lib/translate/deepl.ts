// DeepL REST API (no SDK). Free keys end in ":fx" and use api-free.deepl.com.
// Pure request building + error mapping are exported for tests.

import { TranslateError } from "./errors";

export type DeepLLang = "JA" | "MY" | "EN" | "EN-US";

export function deeplEndpoint(key: string): string {
  return key.trim().endsWith(":fx") ? "https://api-free.deepl.com/v2/translate" : "https://api.deepl.com/v2/translate";
}

export function deeplRequest(key: string, texts: string[], target: DeepLLang, source?: Exclude<DeepLLang, "EN-US">): { url: string; init: RequestInit } {
  return {
    url: deeplEndpoint(key),
    init: {
      method: "POST",
      headers: { Authorization: `DeepL-Auth-Key ${key.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({ text: texts, target_lang: target, ...(source ? { source_lang: source } : {}) }),
    },
  };
}

/** DeepL status → learner-facing code + a diagnosis for the log. */
export function classifyDeepL(status: number, body: string): TranslateError {
  if (status === 403) return new TranslateError("unavailable", "Invalid DeepL API key");
  if (status === 456) return new TranslateError("unavailable", "DeepL monthly character quota used up");
  if (status === 429) return new TranslateError("unavailable", "DeepL rate limited");
  if (status === 413 || status === 414) return new TranslateError("failed", "Request too large for DeepL");
  if (status >= 500) return new TranslateError("unavailable", "DeepL unavailable");
  return new TranslateError("failed", `DeepL request error ${status}: ${body.slice(0, 140)}`);
}

/** Translate several texts to one language in a single request (order kept). */
export async function deeplTranslate(texts: string[], target: DeepLLang, source?: Exclude<DeepLLang, "EN-US">): Promise<string[]> {
  if (texts.length === 0) return [];
  const key = process.env.DEEPL_API_KEY ?? "";
  const { url, init } = deeplRequest(key, texts, target, source);
  let res: Response;
  try {
    res = await fetch(url, { ...init, signal: AbortSignal.timeout(20_000) });
  } catch (error) {
    console.error("translate: DeepL unreachable", error);
    throw new TranslateError("unavailable", "Network error reaching DeepL");
  }
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    const err = classifyDeepL(res.status, body);
    console.error(`translate: DeepL ${res.status}: ${body.slice(0, 200)} → ${err.hint}`);
    throw err;
  }
  const json = (await res.json()) as { translations?: { text: string }[] };
  const out = json.translations?.map((t) => t.text) ?? [];
  if (out.length !== texts.length) throw new TranslateError("failed", "DeepL returned a different number of translations");
  return out;
}
