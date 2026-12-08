"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type Item = { href: string; label: string };

// 13 px comme dans la maquette ; la hauteur de 44 px élargit la cible sans changer le rendu.
const linkClass =
  "inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground";

// Navigation bureau : met en avant la section visible (aria-current + text-foreground).
export function ActiveSectionNav({ items }: { items: readonly Item[] }) {
  const pathname = usePathname();
  // L'état est lié au chemin : après une navigation, l'ancienne section active est ignorée.
  const [state, setState] = useState<{ path: string; id: string } | null>(null);
  const active = state?.path === pathname ? state.id : null;

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setState({ path: pathname, id: entry.target.id });
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <ul className="mr-2 flex items-center gap-[22px]">
      {items.map((item) => {
        const current = item.href.replace("/#", "") === active;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "true" : undefined}
              className={cn(linkClass, current && "text-foreground")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
