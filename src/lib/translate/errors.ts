// Study Lens errors shared by the providers (Anthropic, DeepL).

export type TranslateErrorCode = "refused" | "failed" | "truncated" | "unavailable";

/**
 * `code` is what the learner sees; `hint` is a short diagnosis for the
 * server log (and the response in development only), e.g. "Insufficient
 * Anthropic credits".
 */
export class TranslateError extends Error {
  constructor(
    public code: TranslateErrorCode,
    public hint = "",
  ) {
    super(code);
  }
}

/** Turn an Anthropic API error into a learner-facing code + a diagnosis. */
export function classifyApiError(status: number | undefined, message: string, model: string): TranslateError {
  if (status === 401) return new TranslateError("unavailable", "Invalid API key");
  if (status === 403) return new TranslateError("unavailable", "API key not allowed to use this model");
  if (status === 400 && /credit balance/i.test(message)) return new TranslateError("unavailable", "Insufficient Anthropic credits");
  if (status === 404) return new TranslateError("unavailable", `Unknown model "${model}" (check TRANSLATE_MODEL)`);
  if (status === 413) return new TranslateError("failed", "Request too large");
  if (status === 429) return new TranslateError("unavailable", "Rate limited");
  if (status !== undefined && status >= 500) return new TranslateError("unavailable", "Anthropic API overloaded or down");
  if (status === 400) return new TranslateError("failed", `Schema/request error: ${message.slice(0, 160)}`);
  return new TranslateError("failed", "Network error reaching the Anthropic API");
}

