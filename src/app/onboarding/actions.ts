"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from "@/lib/i18n/dictionary";
import { demoStateFromOnboarding, encodeDemoState, parseOnboarding } from "@/lib/profile";
import { DEMO_PROFILE_COOKIE } from "@/lib/seed-data";
import { getSession } from "@/lib/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function completeOnboarding(raw: unknown): Promise<{ error: "error.generic" } | void> {
  const input = parseOnboarding(raw);
  const session = await getSession();
  if (!input || !session) return { error: "error.generic" };

  const store = await cookies();

  if (session.mode === "demo") {
    store.set(DEMO_PROFILE_COOKIE, encodeDemoState(demoStateFromOnboarding(input)), {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  } else {
    const locale = store.get(LOCALE_COOKIE)?.value;
    const supabase = await createSupabaseServerClient();
    // Upsert, not update: users created before the migration ran have no profile row yet.
    const { error } = await supabase.from("profiles").upsert({
      id: session.userId,
      target_level: input.targetLevel,
      start_week: input.startWeek,
      start_day: input.startDay,
      daily_new_limit: input.dailyNewLimit,
      locale: isLocale(locale) ? locale : DEFAULT_LOCALE,
      onboarded_at: new Date().toISOString(),
    });
    if (error) return { error: "error.generic" };
    // The level's own plan row. Ignored if the level_plans migration hasn't run yet.
    // The level's own plan row; its checkpoint starts where the learner is.
    // Retried without checkpoint columns if that migration hasn't run yet.
    const row = { user_id: session.userId, level: input.targetLevel, start_week: input.startWeek, start_day: input.startDay };
    const withCheckpoint = await supabase.from("level_plans").upsert({
      ...row,
      checkpoint_week: input.startWeek,
      checkpoint_day: input.startDay,
      checkpoint_set_at: new Date().toISOString(),
    });
    if (withCheckpoint.error) await supabase.from("level_plans").upsert(row);
  }

  redirect("/");
}
