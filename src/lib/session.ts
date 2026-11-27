import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { DEMO_COOKIE, DEMO_DISPLAY_NAME, DEMO_PROFILE_COOKIE } from "./seed-data";
import { EMPTY_PROFILE, decodeDemoProfile, isLevel, makeProfile, type LevelPlans, type Profile } from "./profile";
import { isSupabaseConfigured } from "./supabase/config";
import { createSupabaseServerClient } from "./supabase/server";

export type Session =
  | { mode: "demo"; profile: Profile }
  | { mode: "supabase"; userId: string; email: string | null; profile: Profile };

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
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;

  const [{ data: row }, { data: planRows }] = await Promise.all([
    supabase
      .from("profiles")
      .select("display_name, target_level, start_week, start_day, daily_new_limit, onboarded_at")
      .eq("id", data.user.id)
      .maybeSingle(),
    supabase.from("level_plans").select("level, start_week, start_day").eq("user_id", data.user.id),
  ]);

  let profile: Profile = EMPTY_PROFILE;
  if (row) {
    const targetLevel = isLevel(row.target_level) ? row.target_level : null;
    const plans: LevelPlans = {};
    for (const r of planRows ?? []) {
      if (isLevel(r.level)) plans[r.level] = { startWeek: r.start_week, startDay: r.start_day };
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

  return { mode: "supabase", userId: data.user.id, email: data.user.email ?? null, profile };
});
