import type { TimelineEntry } from "./types";

// Entrées d'exemple : à remplacer. Les listes sont triées à l'affichage,
// de la plus récente à la plus ancienne.
export const education: TimelineEntry[] = [
  {
    start: "2023-09",
    end: "2023-12",
    title: "Bootcamp Développeur Web et Mobile",
    organization: "Le Reacteur",
    location: "Paris",
    highlights: ["Formation intensive au développement web et mobile"],
    image: {
      src: "/career/le-reacteur.jpg",
      alt: "Affiche du Reacteur : un élève code aux côtés de son formateur, « Apprendre à coder, oui ! Mais jamais seul »",
    },
    link: {
      label: "Voir la vidéo du Reacteur",
      href: "https://www.youtube.com/watch?v=59XH_-eMQhE",
    },
  },
  {
    start: "2024-09",
    end: "2026-06",
    title: "Exemple de formation",
    organization: "École ou université",
    location: "Ville",
    highlights: ["Spécialité ou projet marquant", "Mention ou résultat"],
  },
];

export const experience: TimelineEntry[] = [
  {
    start: "2025-01",
    end: "2025-06",
    title: "Exemple de poste (stage, alternance, CDI…)",
    organization: "Entreprise",
    location: "Ville",
    highlights: [
      "Réalisation concrète avec son impact",
      "Technologies utilisées au quotidien",
    ],
  },
];

export function sortByMostRecent(entries: TimelineEntry[]): TimelineEntry[] {
  return [...entries].sort((a, b) => b.start.localeCompare(a.start));
}
