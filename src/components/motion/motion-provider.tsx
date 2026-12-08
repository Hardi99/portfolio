"use client";

import { MotionConfig } from "motion/react";

// Toute animation `motion` respecte `prefers-reduced-motion` : les transformations
// (scale, layout) sont désactivées, seule l'opacité reste animée.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
