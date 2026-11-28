import type { Metadata } from "next";
import { MistakesPractice } from "@/components/mistakes/MistakesPractice";
import { getStudyContext } from "@/lib/studyContext";

export const metadata: Metadata = { title: "Practice mistakes" };

const TRACKS = ["all", "goi", "kanji", "grammar"] as const;

/** /mistakes/practice?track=all|goi|kanji|grammar[&today=1 to include items already reviewed today][&only=id,id] */
export default async function MistakesPracticePage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string; today?: string; only?: string }>;
}) {
  const params = await searchParams;
  const ctx = await getStudyContext(Promise.resolve({}));
  if (!ctx) return null;
  const track = TRACKS.find((t) => t === params.track) ?? "all";
  const includeToday = params.today === "1";
  const only = params.only ? params.only.split(",").filter(Boolean).slice(0, 50) : undefined;
  return <MistakesPractice key={`${track}-${includeToday}-${params.only ?? ""}`} {...ctx} track={track} includeToday={includeToday} only={only} />;
}
