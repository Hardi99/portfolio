"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

// Compteur : la valeur finale est lue par les lecteurs d'écran, la partie visuelle
// compte de 0 à la valeur (sauf si le mouvement est réduit).
export function StatCounter({
  value,
  label,
  className,
}: {
  value: number;
  label: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(0, value, {
      duration: 0.9,
      onUpdate: (latest) => setShown(Math.round(latest)),
      onComplete: () => setShown(value),
    });
    return () => controls.stop();
  }, [reduce, value]);

  const display = reduce ? value : shown;

  return (
    <div className={cn("px-5 py-[18px] text-center", className)}>
      <span className="sr-only">
        {value} {label}
      </span>
      {/* `.stat b` (bloc, 28 px) suivi de `.stat span` (en ligne, 12,5 px) comme dans la maquette. */}
      <div aria-hidden>
        <p
          data-testid="stat-visual"
          className="block text-[28px] font-semibold tracking-[-0.03em] text-foreground tabular-nums"
        >
          {display}
        </p>
        <span className="text-[12.5px] text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}
