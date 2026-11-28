import type { Metadata } from "next";
import { WeekTest } from "@/components/test/WeekTest";
import { PLAN_WEEKS, trackCheckpoint } from "@/lib/profile";
import { getStudyContext } from "@/lib/studyContext";

export const metadata: Metadata = { title: "Weekly test" };

/** /study/test?week=1–6[&level=N3] → that week's Day 7 test (default: the checkpoint's week). */
export default async function WeekTestPage({ searchParams }: { searchParams: Promise<{ week?: string; level?: string }> }) {
  const params = await searchParams;
  const ctx = await getStudyContext(Promise.resolve({ level: params.level }));
  if (!ctx) return null;
  const asked = Number(params.week);
  const week = Number.isInteger(asked) && asked >= 1 && asked <= PLAN_WEEKS ? asked : trackCheckpoint({ ...ctx.plan, tracks: undefined }, "goi").week;
  return <WeekTest key={`${ctx.level}-${week}`} mode={ctx.mode} level={ctx.level} plan={ctx.plan} week={week} />;
}
