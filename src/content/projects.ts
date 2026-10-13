import type { Project } from "./types";

// Projets d'exemple : à remplacer par les vrais. Chaque slug doit avoir son
// fichier content/projects/<slug>.mdx pour la page de détail.
export const projects: Project[] = [
  {
    slug: "exemple-site-web",
    title: "Exemple de site web",
    summary:
      "Projet d'exemple pour tester la structure : remplace-le par un vrai site que tu as réalisé.",
    type: "web",
    techs: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: 2026,
    featured: true,
    links: { demo: "https://example.com", repo: "https://github.com" },
  },
  {
    slug: "exemple-librairie",
    title: "Exemple de librairie",
    summary:
      "Librairie d'exemple publiée sur npm, avec sa documentation et ses tests.",
    type: "library",
    techs: ["TypeScript", "Vitest"],
    year: 2025,
    featured: true,
    links: { repo: "https://github.com", npm: "https://www.npmjs.com" },
  },
  {
    slug: "exemple-plugin-figma",
    title: "Exemple de plugin Figma",
    summary: "Plugin Figma d'exemple qui automatise une tâche répétitive de design.",
    type: "figma-plugin",
    techs: ["TypeScript", "Figma API"],
    year: 2025,
    links: { figma: "https://www.figma.com/community" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);

export const allTechs = [...new Set(projects.flatMap((project) => project.techs))].sort(
  (a, b) => a.localeCompare(b, "fr"),
);
