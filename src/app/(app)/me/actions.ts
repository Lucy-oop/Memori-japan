"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { encodeDemoState, isLevel, parsePlan, type DailyLimit, type LevelPlan } from "@/lib/profile";
import { DEMO_PROFILE_COOKIE } from "@/lib/seed-data";
import { getSession } from "@/lib/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Makes `level` the active level. The first time a level is opened, `plan`
 * (its start point) is required; afterwards its saved plan is kept.
 */
export async function setActiveLevel(level: unknown, plan?: unknown): Promise<{ ok: boolean }> {
  const session = await getSession();
  if (!session || !isLevel(level)) return { ok: false };
  const existing = session.profile.plans[level];
  const newPlan: LevelPlan | null = existing ?? parsePlan(plan);
  if (!newPlan) return { ok: false };

  if (session.mode === "demo") {
    const { profile } = session;
    (await cookies()).set(
      DEMO_PROFILE_COOKIE,
      encodeDemoState({
        targetLevel: level,
        dailyNewLimit: profile.dailyNewLimit as DailyLimit,
        plans: { ...profile.plans, [level]: newPlan },
      }),
      { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" },
    );
  } else {
    const supabase = await createSupabaseServerClient();
    if (!existing) {
      const { error } = await supabase.from("level_plans").upsert({
        user_id: session.userId,
        level,
        start_week: newPlan.startWeek,
        start_day: newPlan.startDay,
      });
      if (error) return { ok: false };
    }
    const { error } = await supabase.from("profiles").update({ target_level: level }).eq("id", session.userId);
    if (error) return { ok: false };
  }

  revalidatePath("/", "layout");
  return { ok: true };
}
