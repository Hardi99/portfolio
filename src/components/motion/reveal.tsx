"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  /** Délai avant l'apparition, en secondes. */
  delay?: number;
  as?: "div" | "section" | "li";
  className?: string;
};

// Apparition au défilement : un fondu (opacity + transform) en CSS, déclenché par un
// IntersectionObserver. Aucune librairie d'animation sur la page.
// Le même balisage est rendu côté serveur et client. Avec prefers-reduced-motion,
// le CSS de `.reveal` affiche directement l'état final.
export function Reveal({ children, delay = 0, as: Tag = "div", className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // Ref par fonction : typée HTMLElement, elle convient aux trois balises.
      ref={(element: HTMLElement | null) => {
        ref.current = element;
      }}
      data-visible={visible ? "" : undefined}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}
