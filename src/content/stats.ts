import { education, experience, sortByMostRecent } from "./timeline";
import { projects } from "./projects";
import { skillDomainLabels, skills } from "./skills";
import {
  involvements,
  skillDomains,
  type Involvement,
  type Project,
  type Skill,
  type SkillDomain,
  type TechEvent,
  type TimelineEntry,
} from "./types";

/** Lit une date AAAA-MM-JJ sans passer par Date : aucune dérive de fuseau. */
export function parseDay(date: string): { year: number; month: number; day: number } {
  const [year, month, day] = date.split("-").map(Number);
  return { year, month: month - 1, day };
}

export function projectsBySkill(skill: string, list: Project[]): Project[] {
  return list.filter((project) => project.techs.includes(skill));
}

export function orphanSkills(skillList: Skill[], projectList: Project[]): string[] {
  return skillList
    .filter((skill) => projectsBySkill(skill.name, projectList).length === 0)
    .map((skill) => skill.name);
}

export type SkillGroup = {
  domain: SkillDomain;
  label: string;
  skills: { name: string; count: number }[];
};

export function skillGroups(skillList: Skill[], projectList: Project[]): SkillGroup[] {
  return skillDomains
    .map((domain) => ({
      domain,
      label: skillDomainLabels[domain],
      skills: skillList
        .filter((skill) => skill.domain === domain)
        .map((skill) => ({
          name: skill.name,
          count: projectsBySkill(skill.name, projectList).length,
        })),
    }))
    .filter((group) => group.skills.length > 0);
}

/** Mois abrégés, en capitales comme dans la maquette (« OCT 2026 », « SEPT 2025 »). */
export const MONTHS_SHORT = [
  "JANV",
  "FÉV",
  "MARS",
  "AVR",
  "MAI",
  "JUIN",
  "JUIL",
  "AOÛT",
  "SEPT",
  "OCT",
  "NOV",
  "DÉC",
] as const;

export type YearGroup = { year: number; events: TechEvent[] };

/** Événements regroupés par année, du plus récent au plus ancien. Les années sans événement
 *  sont omises : une liste de cases vides donnait une impression d'absence. */
export function eventsByYear(list: TechEvent[]): YearGroup[] {
  const groups = new Map<number, TechEvent[]>();
  for (const event of sortEventsByRecent(list)) {
    const { year } = parseDay(event.date);
    groups.set(year, [...(groups.get(year) ?? []), event]);
  }
  return [...groups].map(([year, events]) => ({ year, events }));
}

export function countByInvolvement(list: TechEvent[]): Record<Involvement | "all", number> {
  const counts = { all: list.length } as Record<Involvement | "all", number>;
  for (const involvement of involvements) {
    counts[involvement] = list.filter((event) => event.involvement === involvement).length;
  }
  return counts;
}

export function sortEventsByRecent(list: TechEvent[]): TechEvent[] {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

export function homeEvents(list: TechEvent[], limit = 6): TechEvent[] {
  const recent = sortEventsByRecent(list);
  // « featured » sert à choisir les événements retenus, pas à les placer en tête :
  // l'accueil reste dans l'ordre chronologique, du plus récent au plus ancien.
  const picked = [
    ...recent.filter((event) => event.featured),
    ...recent.filter((event) => !event.featured),
  ].slice(0, limit);
  return sortEventsByRecent(picked);
}

export function homeStats(
  projectList: Project[],
  eventList: TechEvent[],
  skillList: Skill[],
): { projects: number; skills: number; events: number; talks: number; since: number | null } {
  const years = eventList.map((event) => parseDay(event.date).year);
  return {
    projects: projectList.length,
    skills: skillList.length - orphanSkills(skillList, projectList).length,
    events: eventList.length,
    talks: eventList.filter((event) => event.involvement === "speaker").length,
    since: years.length > 0 ? Math.min(...years) : null,
  };
}

export type CareerEntry = TimelineEntry & { kind: "experience" | "education" };

export function careerEntries(): CareerEntry[] {
  const merged: CareerEntry[] = [
    ...experience.map((entry) => ({ ...entry, kind: "experience" as const })),
    ...education.map((entry) => ({ ...entry, kind: "education" as const })),
  ];
  return sortByMostRecent(merged) as CareerEntry[];
}

// Garde-fou en développement : une compétence affichée doit avoir un projet.
if (process.env.NODE_ENV === "development") {
  const orphans = orphanSkills(skills, projects);
  if (orphans.length > 0) {
    console.warn(`Compétences sans projet : ${orphans.join(", ")}`);
  }
}
