// Memori's motion system: soft, paper-like physics. Never linear.
// Reduced motion: Settings → Animations (System / On / Reduced) drives the
// app-wide <MotionConfig> (lib/motionPref). "System" follows the OS Reduce
// Motion switch, which turns transform/layout animations into instant changes;
// decorative loops check useStill() (lib/motionPref), which honours the setting.

import type { Transition, Variants } from "framer-motion";

/** Cards, drawers, layout shifts, shared-element pills. */
export const softSpring: Transition = { type: "spring", stiffness: 260, damping: 26, mass: 0.9 };

/** Shared-element pills (nav, toggles, filters): a quick, tactile glide. */
export const pillSpring: Transition = { type: "spring", stiffness: 380, damping: 30 };

/** Bottom sheets and drawers sliding up. */
export const sheetSpring: Transition = { type: "spring", stiffness: 320, damping: 32 };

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
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: softSpring },
};

/** A row whose children pop in one after another (Home's domes). */
export const popGroup: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

/** Child of popGroup: a small spring pop. */
export const pop: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 420, damping: 24 } },
};

/** Slow ambient loop for hero decorations (sun glow, petals, clouds): 6–10 s, eases both ways. */
export function drift(seconds: number, delay = 0): Transition {
  return { duration: seconds, ease: "easeInOut", repeat: Infinity, repeatType: "mirror", delay };
}
