import Image from "next/image";

/**
 * Decorative illustration that sits softly at the bottom edge of a card:
 * the top fades into the card surface, and it's dimmed in dark mode.
 */
export function CardIllustration({
  src,
  className = "h-32",
  position = "50% 78%",
  fade = "to top",
  faint = false,
}: {
  src: string;
  className?: string;
  /** CSS object-position: which part of the artwork shows. */
  position?: string;
  fade?: "to top" | "to bottom";
  /** Much lighter: the art continuing on a card's back. */
  faint?: boolean;
}) {
  // A tall, soft alpha fade so the art melts into the paper.
  const mask = `linear-gradient(${fade}, black 0%, black 45%, transparent 100%)`;
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 ${faint ? "opacity-20 dark:opacity-[0.08]" : "opacity-85 dark:opacity-25"} ${fade === "to top" ? "bottom-0" : "top-0"} ${className}`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <Image src={src} alt="" fill sizes="(max-width: 480px) 100vw, 448px" className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
