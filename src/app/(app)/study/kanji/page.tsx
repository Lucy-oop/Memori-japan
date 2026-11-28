import type { Metadata } from "next";
import { KanjiSession } from "@/components/study/KanjiSession";
import { getStudyContext } from "@/lib/studyContext";

export const metadata: Metadata = { title: "Kanji" };

/**
 * /study/kanji            → today's Kanji for the active level (+ due reviews)
 * /study/kanji?level=N5   → practise that level's Kanji deck
 */
export default async function KanjiPage({ searchParams }: { searchParams: Promise<{ level?: string; scope?: string }> }) {
  const ctx = await getStudyContext(searchParams);
  if (!ctx) return null;
  return <KanjiSession key={`${ctx.level}-${ctx.scope}`} {...ctx} />;
}
