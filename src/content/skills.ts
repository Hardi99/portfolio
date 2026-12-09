import type { Skill, SkillDomain } from "./types";

// Les noms doivent être identiques aux valeurs de project.techs : la
// correspondance compétence <-> projet est exacte. Une compétence n'est listée
// que si au moins un projet la prouve.
export const skills: Skill[] = [
  { name: "React", domain: "front" },
  { name: "Next.js", domain: "front" },
  { name: "Svelte", domain: "front" },
  { name: "Preact", domain: "front" },
  { name: "TypeScript", domain: "front" },
  { name: "Tailwind CSS", domain: "front" },
  { name: "MapLibre", domain: "front" },
  { name: "Hono", domain: "back" },
  { name: "Supabase", domain: "back" },
  { name: "Stripe", domain: "back" },
  { name: "OpenAI API", domain: "back" },
  { name: "API REST", domain: "back" },
  { name: "PostgreSQL", domain: "data" },
  { name: "Drizzle ORM", domain: "data" },
  { name: "Figma API", domain: "outils" },
  { name: "WordPress", domain: "outils" },
  { name: "WooCommerce", domain: "outils" },
  { name: "Elementor", domain: "outils" },
  { name: "Weebly", domain: "outils" },
  { name: "Vitest", domain: "outils" },
  { name: "Playwright", domain: "outils" },
  { name: "CI/CD", domain: "outils" },
];

export const skillDomainLabels: Record<SkillDomain, string> = {
  front: "Front",
  back: "Back",
  data: "Data",
  outils: "Outils & design",
};
