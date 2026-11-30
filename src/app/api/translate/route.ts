import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { translateFree } from "@/lib/translate/freePipeline";
import { translateProvider } from "@/lib/translate/provider";
import { SAMPLE_RESULT, TranslateError, translateWithClaude } from "@/lib/translate/server";
import {
  jstDay,
  MAX_IMAGE_B64,
  MAX_TEXT,
  nextJstMidnight,
  type QuotaInfo,
  type TranslateInput,
} from "@/lib/translate/types";

// Study Lens API. Signed-in learners only.
// - Provider (lib/translate/provider): DeepL ($0 pipeline; photos are read in
//   the browser and arrive as text) or Anthropic (Claude; photos sent as is).
// - Demo mode, or no key at all: returns a sample result, no credit used.
// - Otherwise: one credit per request (TRANSLATE_DAILY_LIMIT, default 15, resets
//   00:00 JST), refunded if the translation fails.

function dailyLimit(): number {
  const n = Number(process.env.TRANSLATE_DAILY_LIMIT);
  return Number.isInteger(n) && n > 0 ? n : 15;
}

const json = (body: unknown, status = 200) => NextResponse.json(body, { status });

async function usedToday(): Promise<number | null> {
  const supabase = await createSupabaseServerClient();
  const { count, error } = await supabase
    .from("translate_usage")
    .select("id", { count: "exact", head: true })
    .eq("day", jstDay(new Date()))
    .neq("status", "failed");
  return error ? null : (count ?? 0);
}

export async function GET() {
  const session = await getSession();
  if (!session) return json({ error: "auth" }, 401);
  const limit = dailyLimit();
  const provider = translateProvider();
  const sample = session.mode === "demo" || provider === "sample";
  let remaining = limit;
  if (!sample) {
    const used = await usedToday();
    if (used === null) return json({ error: "setup" }, 503);
    remaining = Math.max(0, limit - used);
  }
  const quota: QuotaInfo = {
    live: !sample,
    sample,
    limit,
    remaining,
    resetsAt: nextJstMidnight(new Date()).toISOString(),
    // Photos are read in the browser whenever DeepL is the provider — demo mode too (OCR is free; the result stays a sample).
    ocr: provider === "deepl" ? "client" : "server",
  };
  return json({ quota });
}

function parseInput(body: unknown): TranslateInput | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  if (b.mode === "text") {
    const text = typeof b.text === "string" ? b.text.trim() : "";
    if (!text || text.length > MAX_TEXT) return null;
    return { mode: "text", text, zawgyi: b.zawgyi === true };
  }
  if (b.mode === "image") {
    const img = b.image as Record<string, unknown> | undefined;
    const data = typeof img?.data === "string" ? img.data : "";
    const mediaType = img?.mediaType;
    if (!data || data.length > MAX_IMAGE_B64 || !/^[A-Za-z0-9+/=]+$/.test(data)) return null;
    if (mediaType !== "image/jpeg" && mediaType !== "image/png" && mediaType !== "image/webp") return null;
    return { mode: "image", image: { data, mediaType } };
  }
  return null;
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return json({ error: "auth" }, 401);

  let input: TranslateInput | null = null;
  try {
    input = parseInput(await request.json());
  } catch {
    input = null;
  }
  if (!input) return json({ error: "invalid" }, 400);

  const limit = dailyLimit();
  const resetsAt = nextJstMidnight(new Date()).toISOString();

  const provider = translateProvider();
  if (session.mode === "demo" || provider === "sample") {
    const quota: QuotaInfo = { live: false, sample: true, limit, remaining: limit, resetsAt, ocr: provider === "deepl" ? "client" : "server" };
    return json({ result: SAMPLE_RESULT, quota });
  }

  // The DeepL pipeline reads photos in the browser; only text comes here.
  if (provider === "deepl" && input.mode === "image") return json({ error: "invalid" }, 400);

  const supabase = await createSupabaseServerClient();
  const start = await supabase.rpc("start_translate_request", { p_limit: limit });
  if (start.error) {
    console.error("translate: quota unavailable", start.error.message);
    return json({ error: "setup" }, 503);
  }
  const row = (start.data as { request_id: string | null; remaining: number }[] | null)?.[0];
  if (!row?.request_id) {
    const quota: QuotaInfo = { live: true, sample: false, limit, remaining: 0, resetsAt };
    return json({ error: "quota", quota }, 429);
  }

  const finish = async (ok: boolean) => {
    const res = await supabase.rpc("finish_translate_request", { p_id: row.request_id, p_ok: ok });
    return res.error ? false : res.data === true;
  };

  try {
    const result = provider === "deepl" && input.mode === "text" ? await translateFree(input.text, input.zawgyi) : await translateWithClaude(input);
    // If the credit was already settled (e.g. refunded by hand), don't hand out the result.
    if (!(await finish(true))) return json({ error: "cancelled" }, 409);
    const quota: QuotaInfo = { live: true, sample: false, limit, remaining: row.remaining, resetsAt, ocr: provider === "deepl" ? "client" : "server" };
    return json({ result, quota });
  } catch (error) {
    await finish(false); // refund
    const code = error instanceof TranslateError ? error.code : "failed";
    const quota: QuotaInfo = { live: true, sample: false, limit, remaining: row.remaining + 1, resetsAt };
    // The diagnosis only leaves the server in development.
    const hint = process.env.NODE_ENV === "development" && error instanceof TranslateError ? error.hint : undefined;
    return json({ error: code, quota, ...(hint ? { hint } : {}) }, code === "refused" ? 422 : code === "unavailable" ? 503 : 502);
  }
}
