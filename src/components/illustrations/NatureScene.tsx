"use client";

// Home hero: layered washi landscape. Warm peach dusk in light mode, dusk-navy
// twilight with stars in dark mode (colours from --scene-* tokens). The sun
// glow breathes, clouds and a few petals drift slowly; all of it stops when
// the learner asks for reduced motion.

import { useId } from "react";
import { motion } from "framer-motion";
import { useStill } from "@/lib/motionPref";
import { drift } from "@/lib/motion";
import { pinePath } from "./MountainHero";

const W = 400;
const H = 240;

const PINES: [x: number, base: number, h: number][] = [
  [26, 214, 44],
  [50, 220, 64],
  [76, 216, 38],
  [318, 212, 50],
  [344, 218, 72],
  [372, 214, 42],
];

const STARS: [x: number, y: number, r: number][] = [
  [40, 30, 1.1], [92, 54, 0.8], [150, 22, 1], [210, 46, 0.7], [250, 18, 1.2], [352, 40, 0.9], [380, 70, 0.7], [120, 84, 0.6],
];

const PETALS: { x: number; y: number; r: number; dur: number; delay: number; dx: number; dy: number }[] = [
  { x: 70, y: 60, r: 3.2, dur: 9, delay: 0, dx: 14, dy: 10 },
  { x: 168, y: 38, r: 2.4, dur: 7, delay: 1.2, dx: -10, dy: 12 },
  { x: 236, y: 92, r: 2.8, dur: 8, delay: 0.6, dx: 12, dy: 8 },
  { x: 120, y: 120, r: 2.2, dur: 10, delay: 2, dx: -12, dy: 10 },
  { x: 372, y: 104, r: 2.6, dur: 6.5, delay: 0.3, dx: -8, dy: 12 },
];

export function NatureScene({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const still = useStill();
  const loop = (t: ReturnType<typeof drift>) => (still ? { duration: 0 } : t);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--scene-sky-top)" />
          <stop offset="0.55" stopColor="var(--scene-sky-mid)" />
          <stop offset="1" stopColor="var(--scene-sky-bottom)" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="var(--scene-glow)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--scene-glow)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#${id}-sky)`} />

      {/* Stars: only in the twilight (dark) palette. */}
      <g style={{ opacity: "var(--scene-stars)" }}>
        {STARS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#F4EFE6" opacity={0.8} />
        ))}
      </g>

      {/* Sun + breathing glow */}
      <motion.circle
        cx={292}
        cy={124}
        r={74}
        fill={`url(#${id}-glow)`}
        initial={{ opacity: 0.7, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1.06 }}
        transition={loop(drift(7))}
        style={{ transformOrigin: "292px 124px" }}
      />
      <circle cx={292} cy={124} r={28} fill="var(--scene-sun)" />

      {/* Clouds drifting sideways */}
      <motion.g initial={{ x: -6 }} animate={{ x: 10 }} transition={loop(drift(10))} opacity={0.75}>
        <ellipse cx={176} cy={92} rx={26} ry={6} fill="var(--scene-cloud)" />
        <ellipse cx={186} cy={86} rx={14} ry={8} fill="var(--scene-cloud)" />
        <ellipse cx={168} cy={88} rx={10} ry={6} fill="var(--scene-cloud)" />
      </motion.g>
      <motion.g initial={{ x: 8 }} animate={{ x: -8 }} transition={loop(drift(9, 1))} opacity={0.6}>
        <ellipse cx={344} cy={62} rx={22} ry={5} fill="var(--scene-cloud)" />
        <ellipse cx={352} cy={57} rx={12} ry={7} fill="var(--scene-cloud)" />
      </motion.g>

      {/* Translucent ridges, far → near */}
      {/* Far ridge drifts a few px for a gentle parallax against the hills. */}
      <motion.path
        d="M-12 150 Q40 116 76 124 T150 92 Q192 72 226 110 T304 124 Q352 98 412 128 V240 H-12 Z"
        fill="var(--scene-far)"
        opacity={0.8}
        initial={{ x: -5 }}
        animate={{ x: 5 }}
        transition={loop(drift(12))}
      />
      <path d="M0 176 Q64 136 128 160 T248 150 Q318 126 400 162 V240 H0 Z" fill="var(--scene-mid)" opacity={0.7} />
      <path d="M0 200 Q100 170 204 192 T400 188 V240 H0 Z" fill="var(--scene-near)" />
      <path d="M0 222 Q124 202 236 218 T400 214 V240 H0 Z" fill="var(--scene-hill)" />
      {PINES.map(([x, base, h]) => (
        <path key={x} d={pinePath(x, base, h)} fill="var(--scene-pine)" />
      ))}

      {/* A few petals floating in the air */}
      {PETALS.map((p, i) => (
        <motion.ellipse
          key={i}
          cx={p.x}
          cy={p.y}
          rx={p.r}
          ry={p.r * 0.62}
          fill="var(--scene-petal)"
          opacity={0.85}
          initial={{ x: 0, y: 0, rotate: 0 }}
          animate={{ x: p.dx, y: p.dy, rotate: 40 }}
          transition={loop(drift(p.dur, p.delay))}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      ))}
    </svg>
  );
}
