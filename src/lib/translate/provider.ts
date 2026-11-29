import "server-only";

/**
 * Which Study Lens backend serves requests:
 * - TRANSLATE_PROVIDER=deepl (default when DEEPL_API_KEY is set): the $0
 *   pipeline — browser OCR, kuromojin furigana, DeepL translation.
 * - TRANSLATE_PROVIDER=anthropic (needs ANTHROPIC_API_KEY): Claude.
 * - neither key: sample mode.
 */
export type Provider = "deepl" | "anthropic" | "sample";

export function translateProvider(): Provider {
  const want = process.env.TRANSLATE_PROVIDER?.trim().toLowerCase();
  const deepl = Boolean(process.env.DEEPL_API_KEY?.trim());
  const anthropic = Boolean(process.env.ANTHROPIC_API_KEY?.trim());
  if (want === "anthropic" && anthropic) return "anthropic";
  if (want === "deepl" && deepl) return "deepl";
  if (deepl) return "deepl";
  if (anthropic) return "anthropic";
  return "sample";
}
