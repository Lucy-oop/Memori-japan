// Flat washi landscape: rising terracotta sun, three mountain layers, pines.
// Colours come from --ill-* tokens so it follows light/dark mode.

export function pinePath(x: number, base: number, h: number) {
  const w = h * 0.55;
  const p = (dx: number, dy: number) => `${(x + dx * w).toFixed(1)} ${(base - dy * h).toFixed(1)}`;
  return [
    `M${p(0, 1)}`,
    `L${p(0.22, 0.68)}`, `L${p(0.12, 0.68)}`,
    `L${p(0.36, 0.36)}`, `L${p(0.22, 0.36)}`,
    `L${p(0.5, 0.08)}`, `L${p(0.06, 0.08)}`,
    `L${p(0.06, 0)}`, `L${p(-0.06, 0)}`, `L${p(-0.06, 0.08)}`,
    `L${p(-0.5, 0.08)}`,
    `L${p(-0.22, 0.36)}`, `L${p(-0.36, 0.36)}`,
    `L${p(-0.12, 0.68)}`, `L${p(-0.22, 0.68)}`,
    "Z",
  ].join(" ");
}

const PINES: [x: number, base: number, h: number][] = [
  [30, 318, 46],
  [56, 322, 62],
  [82, 320, 40],
  [318, 314, 52],
  [344, 318, 70],
  [370, 316, 44],
];

/**
 * `full`: tall hero (login). `compact`: short strip inside a card (Home) —
 * drops the far ridge, whose peaks would be cropped into a hard edge, and
 * uses a smaller sun that sits low behind the middle ridge.
 */
export function MountainHero({
  className,
  variant = "full",
}: {
  className?: string;
  variant?: "full" | "compact";
}) {
  const compact = variant === "compact";
  return (
    <svg
      viewBox={compact ? "0 200 390 160" : "0 120 390 240"}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden
    >
      {/* No sky here: the parent paints it, so the scenery can sit low. */}
      {compact ? (
        <circle cx="306" cy="238" r="18" fill="var(--ill-sun)" />
      ) : (
        <>
          {/* Viewbox starts at y=120: just above the far ridge (140) and sun top (162). */}
          <circle cx="292" cy="192" r="30" fill="var(--ill-sun)" />
          <path
            d="M0 236 Q40 196 72 206 T150 160 Q190 140 222 186 T300 196 Q350 168 390 210 V360 H0 Z"
            fill="var(--ill-far)"
          />
        </>
      )}
      <path
        d="M0 270 Q60 226 120 252 T236 240 Q300 214 390 250 V360 H0 Z"
        fill="var(--ill-mid)"
      />
      <path d="M0 302 Q96 268 196 292 T390 286 V360 H0 Z" fill="var(--ill-near)" />
      <path d="M0 330 Q120 304 230 324 T390 318 V360 H0 Z" fill="var(--ill-hill)" />
      {PINES.map(([x, base, h]) => (
        <path key={x} d={pinePath(x, base, h)} fill="var(--ill-pine)" />
      ))}
    </svg>
  );
}
