import type { TimelineEntry } from "./types";

// D'après le CV. Les listes sont triées à l'affichage, de la plus récente à la plus ancienne.
// Le bootcamp Le Reacteur figure dans les événements (communauté), pas ici.
export const education: TimelineEntry[] = [
  {
    start: "2024-09",
    end: "2026-09",
    title: "Mastère Expert en développement Full Stack",
    organization: "Ynov",
    location: "Nanterre",
    highlights: [
      "Approfondissement du développement full-stack, des langues et de l'intelligence artificielle",
      "Conception de serveurs MCP",
    ],
  },
  {
    start: "2019-09",
    end: "2023-01",
    title: "Bachelor concepteur développeur de solutions digitales",
    organization: "Digital Campus",
    location: "Paris",
    highlights: ["Développement front-end, back-end et bases de données"],
  },
];

export const experience: TimelineEntry[] = [
  {
    start: "2026-07",
    end: "2026-09",
    title: "Développeur full-stack",
    organization: "Talaref Studio",
    location: "Levallois-Perret",
    highlights: [
      "Plateforme de formation associée au site Monela Hair",
      "Montage vidéo de deux e-formations complètes",
    ],
  },
  {
    start: "2025-11",
    end: "2026-05",
    title: "Développeur front",
    organization: "Vega Components",
    location: "Nanterre",
    highlights: [
      "Librairie de composants utilisable avec Vue, React et Svelte",
      "Composants personnalisables pour suivre le design des projets clients",
    ],
  },
  {
    start: "2025-09",
    end: "2026-05",
    title: "Développeur full-stack",
    organization: "Lumiron",
    location: "Paris",
    highlights: ["Store locator du site de Tessan, téléconsultation présente dans plus de 1 600 lieux de santé"],
  },
];

export function sortByMostRecent(entries: TimelineEntry[]): TimelineEntry[] {
  return [...entries].sort((a, b) => b.start.localeCompare(a.start));
}
