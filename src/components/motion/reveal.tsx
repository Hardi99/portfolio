"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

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
// Avec prefers-reduced-motion, l'élément est rendu tel quel, sans animation.
export function Reveal({ children, delay = 0, as = "div", className }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motionTags[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </MotionTag>
  );
}
