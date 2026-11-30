import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { DEMO_COOKIE, DEMO_DISPLAY_NAME, DEMO_PROFILE_COOKIE } from "./seed-data";
import { EMPTY_PROFILE, decodeDemoProfile, isLevel, makeProfile, type LevelPlan, type LevelPlans, type Profile } from "./profile";
import { isSupabaseConfigured } from "./supabase/config";
import { createSupabaseServerClient } from "./supabase/server";

export type Session =
  | { mode: "demo"; profile: Profile }
  | { mode: "supabase"; userId: string; email: string | null; profile: Profile };

type PlanRow = {
  level: string;
  start_week: number;
  start_day: number;
  checkpoint_week?: number | null;
  checkpoint_day?: number | null;
  goi_week?: number | null;
  goi_day?: number | null;
  kanji_week?: number | null;
  kanji_day?: number | null;
  grammar_week?: number | null;
  grammar_day?: number | null;
};

const PLAN_COLUMNS =
  "level, start_week, start_day, checkpoint_week, checkpoint_day, goi_week, goi_day, kanji_week, kanji_day, grammar_week, grammar_day";

/** Plan rows with checkpoints; falls back to the old columns before that migration has run. */
async function loadPlanRows(supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>, userId: string) {
  const full = await supabase.from("level_plans").select(PLAN_COLUMNS).eq("user_id", userId);
  if (!full.error) return { data: full.data as PlanRow[] };
  const basic = await supabase.from("level_plans").select("level, start_week, start_day").eq("user_id", userId);
  return { data: (basic.data ?? []) as PlanRow[] };
}

function lesson(week: number | null | undefined, day: number | null | undefined) {
  return week && day ? { week, day } : undefined;
}

function planFromRow(r: PlanRow): LevelPlan {
  const plan: LevelPlan = { startWeek: r.start_week, startDay: r.start_day };
  const checkpoint = lesson(r.checkpoint_week, r.checkpoint_day);
  if (checkpoint) plan.checkpoint = checkpoint;
  const tracks = {
    goi: lesson(r.goi_week, r.goi_day),
    kanji: lesson(r.kanji_week, r.kanji_day),
    grammar: lesson(r.grammar_week, r.grammar_day),
  };
  const set = Object.fromEntries(Object.entries(tracks).filter(([, v]) => v));
  if (Object.keys(set).length > 0) plan.tracks = set;
  return plan;
}

/** The current learner, or null when signed out. Cached per request. */
export const getSession = cache(async (): Promise<Session | null> => {
  const store = await cookies();

  if (store.get(DEMO_COOKIE)?.value === "1") {
    return {
      mode: "demo",
      profile: decodeDemoProfile(store.get(DEMO_PROFILE_COOKIE)?.value, DEMO_DISPLAY_NAME),
    };
  }

  if (!isSupabaseConfigured) return null;

  const supabase = await createSupabaseServerClient();
  // Verified locally (cached ES256 keys), so the only network wait is the
  // profile + plans read below. RLS still checks the JWT on every query.
  const { data: auth } = await supabase.auth.getClaims();
  const claims = auth?.claims;
  if (!claims?.sub) return null;
  const user = { id: claims.sub, email: typeof claims.email === "string" ? claims.email : null };

  const [{ data: row }, { data: planRows }] = await Promise.all([
    supabase
      .from("profiles")
      .select("display_name, target_level, start_week, start_day, daily_new_limit, onboarded_at")
      .eq("id", user.id)
      .maybeSingle(),
    loadPlanRows(supabase, user.id),
  ]);

  let profile: Profile = EMPTY_PROFILE;
  if (row) {
    const targetLevel = isLevel(row.target_level) ? row.target_level : null;
    const plans: LevelPlans = {};
    for (const r of planRows ?? []) {
      if (isLevel(r.level)) plans[r.level] = planFromRow(r);
    }
    // Before the level_plans migration has run, fall back to the profile's own start point.
    if (targetLevel && !plans[targetLevel]) plans[targetLevel] = { startWeek: row.start_week, startDay: row.start_day };
    profile = makeProfile({
      displayName: row.display_name,
      targetLevel,
      dailyNewLimit: row.daily_new_limit,
      onboarded: row.onboarded_at !== null,
      plans,
    });
  }

  return { mode: "supabase", userId: user.id, email: user.email, profile };
});

/** Demo mode keeps the exam choice in its own cookie. */
export const DEMO_EXAM_COOKIE = "memori-demo-exam";

/**
 * The learner's saved JLPT sitting ('YYYY-07' / 'YYYY-12' / 'none'), or null
 * for "pick one for me". Null too before the stats migration has run.
 */
export const getExamSession = cache(async (): Promise<string | null> => {
  const session = await getSession();
  if (!session) return null;
  if (session.mode === "demo") return (await cookies()).get(DEMO_EXAM_COOKIE)?.value ?? null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("profiles").select("exam_session").eq("id", session.userId).maybeSingle();
  return error ? null : ((data?.exam_session as string | null | undefined) ?? null);
});
