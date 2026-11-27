import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { DEMO_COOKIE, DEMO_DISPLAY_NAME, DEMO_PROFILE_COOKIE } from "./seed-data";
import { EMPTY_PROFILE, decodeDemoProfile, type JlptLevel, type Profile } from "./profile";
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

  const { data: row } = await supabase
    .from("profiles")
    .select("display_name, target_level, start_week, start_day, daily_new_limit, onboarded_at")
    .eq("id", data.user.id)
    .maybeSingle();

  const profile: Profile = row
    ? {
        displayName: row.display_name,
        targetLevel: row.target_level as JlptLevel | null,
        startWeek: row.start_week,
        startDay: row.start_day,
        dailyNewLimit: row.daily_new_limit,
        onboarded: row.onboarded_at !== null,
      }
    : EMPTY_PROFILE;

  return { mode: "supabase", userId: data.user.id, email: data.user.email ?? null, profile };
});
