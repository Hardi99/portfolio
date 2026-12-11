"use client";

import { LayoutTemplate, Sparkles, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiDrizzle,
  SiFigma,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiStripe,
  SiSupabase,
  SiSvelte,
  SiTailwindcss,
  SiTypescript,
  SiWordpress,
} from "react-icons/si";

import { cn } from "@/lib/utils";

// Logos Simple Icons, en couleur du texte (pas aux couleurs des marques) pour rester sobre.
// Sans logo officiel dans Simple Icons, une icône Lucide générique prend le relais.
const icons: Record<string, IconType | LucideIcon> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  Svelte: SiSvelte,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  Supabase: SiSupabase,
  Stripe: SiStripe,
  "OpenAI API": Sparkles,
  PostgreSQL: SiPostgresql,
  "Drizzle ORM": SiDrizzle,
  "Figma API": SiFigma,
  WordPress: SiWordpress,
  Weebly: LayoutTemplate,
};

/** Icône décorative d'une techno : toujours accompagnée de son nom en texte. */
export function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name];
  if (!Icon) return null;
  return <Icon aria-hidden="true" focusable="false" className={cn("size-3.5 shrink-0", className)} />;
}
