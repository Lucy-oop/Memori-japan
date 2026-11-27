import type { Metadata } from "next";
import { KanjiSession } from "@/components/study/KanjiSession";
import { isLevel } from "@/lib/profile";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Kanji" };

/**
 * /study/kanji            → today's Kanji for the active level (+ due reviews)
 * /study/kanji?level=N5   → practise that level's Kanji deck
 */
export default async function KanjiPage({ searchParams }: { searchParams: Promise<{ level?: string }> }) {
  const session = await getSession();
  if (!session) return null;
  const { profile } = session;
  const requested = (await searchParams).level?.toUpperCase();
  const level = isLevel(requested) ? requested : (profile.targetLevel ?? "N3");
  const plan = profile.plans[level] ?? { startWeek: 1, startDay: 1 };

  return <KanjiSession key={level} mode={session.mode} level={level} plan={plan} dailyNewLimit={profile.dailyNewLimit} />;
}
