"use client";

// A calm, one-off shower of sakura petals (~2.5 s) for session-complete
// screens and "All clear". Decorative only; skipped for reduced motion.

import { motion } from "framer-motion";
import { useStill } from "@/lib/motionPref";

const COUNT = 11;
const COLORS = ["#F7C6A5", "#F2A88A", "#E38C6B", "#F9D5C1", "#D86B49"];

/** Deterministic pseudo-random in [0, 1) so renders are stable. */
function rand(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function Petal({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 20 20" className="size-full" aria-hidden>
      <path d="M10 1 C15 5 17 11 10 19 C3 11 5 5 10 1 Z" fill={color} />
      <path d="M10 4 L10 15" stroke="white" strokeOpacity="0.35" strokeWidth="1" />
    </svg>
  );
}

export function SakuraFall() {
  const still = useStill();
  if (still) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {Array.from({ length: COUNT }, (_, i) => {
        const left = 6 + rand(i, 1) * 88;
        const size = 10 + rand(i, 2) * 10;
        const sway = (rand(i, 3) - 0.5) * 120;
        const spin = (rand(i, 4) - 0.5) * 540;
        const delay = rand(i, 5) * 0.7;
        const duration = 2 + rand(i, 6) * 0.9;
        return (
          <motion.span
            key={i}
            className="absolute -top-6 block"
            style={{ left: `${left}%`, width: size, height: size }}
            initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
            animate={{ y: "105vh", x: [0, sway * 0.6, sway], rotate: spin, opacity: [0, 1, 1, 0] }}
            transition={{ duration, delay, ease: "easeIn", opacity: { duration, delay, times: [0, 0.1, 0.8, 1] } }}
          >
            <Petal color={COLORS[i % COLORS.length]} />
          </motion.span>
        );
      })}
    </div>
  );
}
