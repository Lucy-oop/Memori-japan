import type { Metadata } from "next";
import { GoiSession } from "@/components/study/GoiSession";
import { getStudyContext } from "@/lib/studyContext";

export const metadata: Metadata = { title: "Goi" };

/** /study/goi → today's Goi for the active level (+ due reviews); ?level=N5 for another deck. */
export default async function GoiPage({ searchParams }: { searchParams: Promise<{ level?: string; scope?: string }> }) {
  const ctx = await getStudyContext(searchParams);
  if (!ctx) return null;
  return <GoiSession key={`${ctx.level}-${ctx.scope}`} {...ctx} />;
}
