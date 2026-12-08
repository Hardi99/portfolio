import type { Project } from "./types";

// Projets d'exemple : à remplacer par les vrais. Chaque slug doit avoir son
// fichier content/projects/<slug>.mdx pour la page de détail. Les techs doivent
// reprendre les noms de skills.ts.
export const projects: Project[] = [
  {
    slug: "exemple-site-web",
    title: "Exemple de site web",
    summary:
      "Projet d'exemple pour tester la structure : remplace-le par un vrai site que tu as réalisé.",
    type: "web",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Accessibilité"],
    year: 2026,
    featured: true,
    outcome: "Site mis en ligne, score Lighthouse accessibilité de 100.",
    links: { demo: "https://example.com", repo: "https://github.com" },
  },
  {
    slug: "exemple-librairie",
    title: "Exemple de librairie",
    summary:
      "Librairie d'exemple publiée sur npm, avec sa documentation et ses tests.",
    type: "library",
    techs: ["TypeScript", "Vitest", "CI/CD"],
    year: 2025,
    featured: true,
    outcome: "Publiée sur npm, testée automatiquement à chaque commit.",
    links: { repo: "https://github.com", npm: "https://www.npmjs.com" },
  },
  {
    slug: "exemple-plugin-figma",
    title: "Exemple de plugin Figma",
    summary: "Plugin Figma d'exemple qui automatise une tâche répétitive de design.",
    type: "figma-plugin",
    techs: ["TypeScript", "Figma API"],
    year: 2025,
    outcome: "Une tâche de design de 30 minutes réduite à un clic.",
    links: { figma: "https://www.figma.com/community" },
  },
  {
    slug: "exemple-pipeline-data",
    title: "Exemple de pipeline de données",
    summary:
      "Pipeline d'exemple qui charge, transforme et expose des données via une API.",
    type: "data",
    techs: ["Python", "SQL", "dbt", "PostgreSQL", "Node.js", "API REST"],
    year: 2024,
    outcome: "Rapports hebdomadaires générés automatiquement au lieu d'être saisis à la main.",
    links: { repo: "https://github.com" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);

export const allTechs = [...new Set(projects.flatMap((project) => project.techs))].sort(
  (a, b) => a.localeCompare(b, "fr"),
);
