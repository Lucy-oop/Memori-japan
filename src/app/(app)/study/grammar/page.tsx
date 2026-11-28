import type { Metadata } from "next";
import { GrammarQuiz } from "@/components/study/GrammarQuiz";
import { SakubunSession } from "@/components/study/SakubunSession";
import { getStudyContext } from "@/lib/studyContext";

export const metadata: Metadata = { title: "Grammar" };

/**
 * /study/grammar             → today's lesson, 4-option quiz
 * /study/grammar?mode=write  → today's lesson, 作文 (sentence building, self-graded)
 */
export default async function GrammarPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string; mode?: string; scope?: string }>;
}) {
  const params = await searchParams;
  const ctx = await getStudyContext(Promise.resolve(params));
  if (!ctx) return null;
  return params.mode === "write" ? (
    <SakubunSession key={`w-${ctx.level}`} {...ctx} />
  ) : (
    <GrammarQuiz key={`q-${ctx.level}-${ctx.scope}`} {...ctx} />
  );
}
