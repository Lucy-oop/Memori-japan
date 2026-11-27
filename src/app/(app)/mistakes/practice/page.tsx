import type { Metadata } from "next";
import { MistakesPractice } from "@/components/mistakes/MistakesPractice";
import { getStudyContext } from "@/lib/studyContext";

export const metadata: Metadata = { title: "Practice mistakes" };

const TRACKS = ["all", "goi", "kanji", "grammar"] as const;

/** /mistakes/practice?track=all|goi|kanji|grammar[&today=1 to include items already reviewed today] */
export default async function MistakesPracticePage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string; today?: string }>;
}) {
  const params = await searchParams;
  const ctx = await getStudyContext(Promise.resolve({}));
  if (!ctx) return null;
  const track = TRACKS.find((t) => t === params.track) ?? "all";
  const includeToday = params.today === "1";
  return <MistakesPractice key={`${track}-${includeToday}`} {...ctx} track={track} includeToday={includeToday} />;
}
