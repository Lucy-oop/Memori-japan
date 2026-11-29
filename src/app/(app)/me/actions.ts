"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { AVAILABLE_LEVELS } from "@/content";
import {
  encodeDemoState,
  isLevel,
  parseLesson,
  parsePlan,
  parseTrackLessons,
  type DailyLimit,
  type LevelPlan,
} from "@/lib/profile";
import { DEMO_PROFILE_COOKIE } from "@/lib/seed-data";
import { DEMO_EXAM_COOKIE, getSession } from "@/lib/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Makes `level` the active level. The first time a level is opened, `plan`
 * (its start point) is required; afterwards its saved plan is kept.
 */
export async function setActiveLevel(level: unknown, plan?: unknown): Promise<{ ok: boolean }> {
  const session = await getSession();
  if (!session || !isLevel(level)) return { ok: false };
  const existing = session.profile.plans[level];
  const parsed = parsePlan(plan);
  const newPlan: LevelPlan | null =
    existing ?? (parsed ? { ...parsed, checkpoint: parsed.checkpoint ?? { week: parsed.startWeek, day: parsed.startDay } } : null);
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
      const row = { user_id: session.userId, level, start_week: newPlan.startWeek, start_day: newPlan.startDay };
      const full = await supabase.from("level_plans").upsert({
        ...row,
        checkpoint_week: newPlan.checkpoint?.week,
        checkpoint_day: newPlan.checkpoint?.day,
        checkpoint_set_at: new Date().toISOString(),
      });
      // Before the checkpoints migration: save the plain plan.
      if (full.error && (await supabase.from("level_plans").upsert(row)).error) return { ok: false };
    }
    const { error } = await supabase.from("profiles").update({ target_level: level }).eq("id", session.userId);
    if (error) return { ok: false };
  }

  revalidatePath("/", "layout");
  return { ok: true };
}

/**
 * Saves where the learner is (the practice-gym checkpoint) for `level`, and
 * makes it the active level. `tracks` = per-track overrides, or null for one
 * shared checkpoint. Levels without content can't be chosen.
 */
export async function saveCheckpoint(level: unknown, checkpoint: unknown, tracks: unknown): Promise<{ ok: boolean }> {
  const session = await getSession();
  const cp = parseLesson(checkpoint);
  if (!session || !isLevel(level) || !AVAILABLE_LEVELS.includes(level) || !cp) return { ok: false };
  const overrides = parseTrackLessons(tracks);
  const previous = session.profile.plans[level];
  const plan: LevelPlan = {
    startWeek: previous?.startWeek ?? cp.week,
    startDay: previous?.startDay ?? cp.day,
    checkpoint: cp,
    ...(overrides ? { tracks: overrides } : {}),
  };

  if (session.mode === "demo") {
    const { profile } = session;
    (await cookies()).set(
      DEMO_PROFILE_COOKIE,
      encodeDemoState({
        targetLevel: level,
        dailyNewLimit: profile.dailyNewLimit as DailyLimit,
        plans: { ...profile.plans, [level]: plan },
      }),
      { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" },
    );
  } else {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("level_plans").upsert({
      user_id: session.userId,
      level,
      start_week: plan.startWeek,
      start_day: plan.startDay,
      checkpoint_week: cp.week,
      checkpoint_day: cp.day,
      goi_week: overrides?.goi?.week ?? null,
      goi_day: overrides?.goi?.day ?? null,
      kanji_week: overrides?.kanji?.week ?? null,
      kanji_day: overrides?.kanji?.day ?? null,
      grammar_week: overrides?.grammar?.week ?? null,
      grammar_day: overrides?.grammar?.day ?? null,
      checkpoint_set_at: new Date().toISOString(),
    });
    if (error) return { ok: false };
    if (session.profile.targetLevel !== level) {
      const res = await supabase.from("profiles").update({ target_level: level }).eq("id", session.userId);
      if (res.error) return { ok: false };
    }
  }

  revalidatePath("/", "layout");
  return { ok: true };
}

/** Stats: which JLPT sitting to count down to ('YYYY-07' / 'YYYY-12'), 'none', or null = automatic. */
export async function saveExamSession(value: unknown): Promise<{ ok: boolean }> {
  const session = await getSession();
  const valid = value === null || value === "none" || (typeof value === "string" && /^\d{4}-(07|12)$/.test(value));
  if (!session || !valid) return { ok: false };
  if (session.mode === "demo") {
    const store = await cookies();
    if (value === null) store.delete(DEMO_EXAM_COOKIE);
    else store.set(DEMO_EXAM_COOKIE, value as string, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return { ok: true };
  }
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("profiles").update({ exam_session: value }).eq("id", session.userId);
  return { ok: !error };
}
