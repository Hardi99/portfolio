import type { Skill, SkillDomain } from "./types";

// Les noms doivent être identiques aux valeurs de project.techs : la
// correspondance compétence <-> projet est exacte.
export const skills: Skill[] = [
  { name: "React", domain: "front" },
  { name: "Next.js", domain: "front" },
  { name: "TypeScript", domain: "front" },
  { name: "Tailwind CSS", domain: "front" },
  { name: "Node.js", domain: "back" },
  { name: "PostgreSQL", domain: "back" },
  { name: "API REST", domain: "back" },
  { name: "Python", domain: "data" },
  { name: "SQL", domain: "data" },
  { name: "dbt", domain: "data" },
  { name: "Figma API", domain: "outils" },
  { name: "Vitest", domain: "outils" },
  { name: "CI/CD", domain: "outils" },
  { name: "Accessibilité", domain: "outils" },
];

export const skillDomainLabels: Record<SkillDomain, string> = {
  front: "Front",
  back: "Back",
  data: "Data",
  outils: "Outils & design",
};
