import type { Metadata } from "next";
import { ChainedSession } from "@/components/study/ChainedSession";
import { getStudyContext } from "@/lib/studyContext";

export const metadata: Metadata = { title: "Practice" };

/** /study/session?scope=today|week|mix|sprint|random → Kanji → Goi → Grammar for that scope. */
export default async function SessionPage({ searchParams }: { searchParams: Promise<{ scope?: string }> }) {
  const ctx = await getStudyContext(searchParams);
  if (!ctx) return null;
  return <ChainedSession key={`${ctx.level}-${ctx.scope}`} {...ctx} />;
}
