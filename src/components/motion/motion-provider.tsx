"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

// Toute animation `motion` respecte `prefers-reduced-motion` : les transformations
// (scale, layout) sont désactivées, seule l'opacité reste animée.
// LazyMotion + composants `m` : le moteur d'animation est chargé après la page
// (`strict` interdit les composants `motion.*`, qui l'embarqueraient en entier).
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
