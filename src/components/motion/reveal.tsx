"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  as?: "div" | "section" | "li";
  className?: string;
};

const motionTags = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
} as const;

// Apparition au défilement (opacity + transform uniquement).
// Le même balisage est rendu côté serveur et client (pas de divergence
// d'hydratation). Avec prefers-reduced-motion, le CSS neutralise le style
// inline initial (opacity 0) et Motion n'anime pas : état final affiché.
export function Reveal({ children, delay = 0, as = "div", className }: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motionTags[as];

  return (
    <MotionTag
      className={cn("motion-reduce:opacity-100! motion-reduce:transform-none!", className)}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </MotionTag>
  );
}
