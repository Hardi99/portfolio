"use client";

import { FlaskConical, LayoutTemplate, Network, Sparkles, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiDrizzle,
  SiElementor,
  SiFigma,
  SiGithubactions,
  SiHono,
  SiMaplibre,
  SiNextdotjs,
  SiPostgresql,
  SiPreact,
  SiReact,
  SiStripe,
  SiSupabase,
  SiSvelte,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
  SiWoocommerce,
  SiWordpress,
} from "react-icons/si";

import { cn } from "@/lib/utils";

// Logos Simple Icons, en couleur du texte (pas aux couleurs des marques) pour rester sobre.
// Sans logo officiel dans Simple Icons, une icône Lucide générique prend le relais.
const icons: Record<string, IconType | LucideIcon> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  Svelte: SiSvelte,
  Preact: SiPreact,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  MapLibre: SiMaplibre,
  Hono: SiHono,
  Supabase: SiSupabase,
  Stripe: SiStripe,
  "OpenAI API": Sparkles,
  "API REST": Network,
  PostgreSQL: SiPostgresql,
  "Drizzle ORM": SiDrizzle,
  "Figma API": SiFigma,
  WordPress: SiWordpress,
  WooCommerce: SiWoocommerce,
  Elementor: SiElementor,
  Weebly: LayoutTemplate,
  Vitest: SiVitest,
  Playwright: FlaskConical,
  "CI/CD": SiGithubactions,
};

/** Icône décorative d'une techno : toujours accompagnée de son nom en texte. */
export function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name];
  if (!Icon) return null;
  return <Icon aria-hidden="true" focusable="false" className={cn("size-3.5 shrink-0", className)} />;
}
