// Memori's motion system: soft, paper-like physics. Never linear.
// Reduced motion is honoured app-wide by <MotionConfig reducedMotion="user">
// (Providers), which turns transform/layout animations into instant changes;
// components with purely decorative loops also check useReducedMotion().

import type { Transition, Variants } from "framer-motion";

/** Cards, drawers, layout shifts, shared-element pills. */
export const softSpring: Transition = { type: "spring", stiffness: 260, damping: 26, mass: 0.9 };

/** Quick settle for small elements (dots, badges). */
export const quickSpring: Transition = { type: "spring", stiffness: 420, damping: 30 };

/** Press feedback for every primary button, track pill and MC choice. */
export const snappyTap = { scale: 0.96 } as const;

/** Parent of a screen: children fade up one after another. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.02 } },
};

/** Child of `stagger`: gentle rise. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: softSpring },
};

/** Slow ambient loop for hero decorations (sun glow, petals, clouds): 6–10 s, eases both ways. */
export function drift(seconds: number, delay = 0): Transition {
  return { duration: seconds, ease: "easeInOut", repeat: Infinity, repeatType: "mirror", delay };
}
