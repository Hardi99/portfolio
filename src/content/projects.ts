import type { Project } from "./types";

// Chaque slug a son fichier content/projects/<slug>.mdx pour la page de détail.
// Les techs reprennent exactement les noms de skills.ts.
export const projects: Project[] = [
  {
    slug: "design-guardian",
    title: "Design Guardian",
    summary:
      "Plugin Figma de versioning et de QA pour les équipes design : checkpoints, diff géométrique au centième de pixel, branches et changelog rédigé par IA.",
    type: "figma-plugin",
    techs: [
      "TypeScript",
      "Preact",
      "Tailwind CSS",
      "Hono",
      "Supabase",
      "PostgreSQL",
      "OpenAI API",
      "Figma API",
      "Vitest",
      "CI/CD",
    ],
    year: 2026,
    image: "/projects/design-guardian.webp",
    featured: true,
    outcome: "Publié sur la Figma Community et utilisable sur tous les plans Figma, y compris gratuits.",
    links: {
      figma: "https://www.figma.com/community/plugin/1621623685015334277/design-guardian",
      demo: "https://design-guardian.vercel.app",
      repo: "https://github.com/Hardi99/design-guardian",
    },
  },
  {
    slug: "monela-hair-formation",
    title: "Monela Hair Formation",
    summary:
      "Plateforme de formations vidéo à la coiffure (tissage et closure) : comptes, paiement en ligne et lecteur de leçons sur mobile.",
    type: "web",
    techs: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Stripe",
      "Playwright",
      "CI/CD",
    ],
    year: 2026,
    image: "/projects/monela-hair-formation.webp",
    featured: true,
    outcome: "Réalisée chez Talaref Studio, avec le montage vidéo des deux e-formations proposées.",
    links: { demo: "https://monela-hair-formation.vercel.app" },
  },
  {
    slug: "marvel-explorer",
    title: "Marvel Explorer",
    summary:
      "Catalogue de l'univers Marvel (personnages, comics, films) avec recherche, pagination par l'URL et favoris pour les membres.",
    type: "web",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "API REST"],
    year: 2026,
    image: "/projects/marvel-explorer.webp",
    featured: true,
    outcome: "Pages rendues côté serveur depuis un cache, comptes et favoris gérés par Server Actions.",
    links: {
      demo: "https://marvel-explorer-app.vercel.app",
      repo: "https://github.com/Hardi99/marvel-explorer",
    },
  },
  {
    slug: "alpha-langues",
    title: "Alpha Langues",
    summary:
      "Site d'un organisme de formation en langues certifié Qualiopi : 12 langues, formations finançables CPF, boutique et test de niveau.",
    type: "web",
    techs: ["WordPress", "WooCommerce", "Elementor"],
    year: 2026,
    image: "/projects/alpha-langues.webp",
    featured: true,
    links: { demo: "https://www.alphalangues.fr" },
  },
  {
    slug: "geocode",
    title: "Géocode",
    summary:
      "Géocodage d'adresses françaises sur carte interactive, avec les points d'intérêt autour de l'adresse trouvée.",
    type: "web",
    techs: ["Svelte", "TypeScript", "Tailwind CSS", "MapLibre", "API REST"],
    year: 2026,
    links: {
      demo: "https://svelte-kit-geocode.vercel.app",
      repo: "https://github.com/Hardi99/svelte-kit-geocode",
    },
  },
  {
    slug: "science-chretienne-paris",
    title: "Deuxième Église du Christ, Scientiste, Paris",
    summary:
      "Site d'une église de Paris 16e : horaires des services, conférences, actualités et histoires de la Bible pour les plus jeunes.",
    type: "web",
    techs: ["Weebly"],
    year: 2026,
    image: "/projects/science-chretienne-paris.webp",
    links: { demo: "https://www.sciencechretienneparis2.com" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);

export const allTechs = [...new Set(projects.flatMap((project) => project.techs))].sort(
  (a, b) => a.localeCompare(b, "fr"),
);
