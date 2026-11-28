import Image from "next/image";
import type { JlptLevel } from "@/lib/profile";

/** Washi & Sakura illustrations in public/illustrations (≈800px WebP). */
export const ART = {
  allClear: "/illustrations/all-clear.webp",
  lensEmpty: "/illustrations/lens-empty.webp",
  statsEmpty: "/illustrations/stats-empty.webp",
  demoSign: "/illustrations/demo-sign.webp",
} as const;

/** Journey art per level. N4 has none yet: LevelArt shows a soft placeholder. */
const LEVEL_ART: Partial<Record<JlptLevel, string>> = {
  N5: "/illustrations/level-n5.webp",
  N3: "/illustrations/level-n3.webp",
  N2: "/illustrations/level-n2.webp",
};

/**
 * An illustration in a soft rounded frame. Fills its box (object-cover); size
 * the box with className (e.g. aspect-[16/9]). Slightly toned down in dark mode
 * so the warm art doesn't glare.
 */
export function FramedIllustration({
  src,
  alt = "",
  className = "",
  sizes = "(max-width: 480px) 100vw, 448px",
  position = "50% 50%",
  priority = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  position?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] bg-sand ring-1 ring-ink/5 dark:ring-white/10 ${className}`}
      aria-hidden={alt === "" ? true : undefined}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover dark:brightness-[0.82] dark:saturate-[0.9]"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

/** Mini banner for a JLPT level (onboarding, checkpoint switcher). */
export function LevelArt({ level, className = "", sizes = "(max-width: 480px) 50vw, 220px" }: { level: JlptLevel; className?: string; sizes?: string }) {
  const src = LEVEL_ART[level];
  if (src) return <FramedIllustration src={src} className={className} sizes={sizes} />;
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden rounded-[24px] bg-linear-to-b from-[#FBEADB] to-[#E3EBDF] ring-1 ring-ink/5 dark:from-[#2E2A26] dark:to-[#26302A] dark:ring-white/10 ${className}`}
    >
      <svg viewBox="0 0 200 80" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <circle cx="140" cy="38" r="12" fill="#E2845F" opacity="0.55" />
        <path d="M0 62 Q40 44 80 54 T160 48 T200 52 V80 H0 Z" fill="#A7B9A3" opacity="0.6" />
        <path d="M0 70 Q60 58 120 66 T200 64 V80 H0 Z" fill="#7E9A85" opacity="0.55" />
      </svg>
    </div>
  );
}
