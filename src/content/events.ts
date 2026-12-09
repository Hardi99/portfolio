import type { TechEvent } from "./types";

// Les photos vivent dans public/events/<slug>/, numérotées 1.jpg, 2.jpg…
const photo = (slug: string, n: number, alt: string) => ({
  src: `/events/${slug}/${n}.jpg`,
  alt,
});

export const events: TechEvent[] = [
  {
    slug: "master-dev-france-2025",
    name: "Master Dev France 2025",
    date: "2025-03-13",
    city: "Paris",
    involvement: "hackathon",
    description: "Championnat de développement Master Dev France, édition 2025.",
    photos: [
      photo(
        "master-dev-france-2025",
        1,
        "Photo de groupe des participants en t-shirt Master Dev France 2025",
      ),
    ],
  },
  {
    slug: "ng-baguette-conf-2025",
    name: "NG Baguette Conf",
    date: "2025-05-24",
    city: "Paris",
    involvement: "participant",
    description:
      "Conférence de la communauté Angular française : accessibilité, httpResource, SSR et hydratation au programme.",
    featured: true,
    photos: [
      photo(
        "ng-baguette-conf-2025",
        1,
        "Avec d'autres participants devant l'écran du programme de la conférence",
      ),
      photo("ng-baguette-conf-2025", 2, "Avec un participant, dépliant Angular en main"),
      photo("ng-baguette-conf-2025", 3, "Avec un participant entre deux talks"),
      photo("ng-baguette-conf-2025", 4, "Avec un participant, badge de la conférence au cou"),
    ],
  },
  {
    slug: "tech-rocks-summit-2025",
    name: "Tech Rocks Summit",
    date: "2025-12-08",
    city: "Paris",
    involvement: "participant",
    description: "Sommet annuel des CTO et leaders tech, au Théâtre de Paris.",
    featured: true,
    photos: [
      photo(
        "tech-rocks-summit-2025",
        1,
        "Avec un participant dans le foyer du Théâtre de Paris",
      ),
    ],
  },
  {
    slug: "ai-day-2026",
    name: "AI Day",
    date: "2026-02-23",
    city: "Paris",
    involvement: "participant",
    description: "Journée consacrée à l'intelligence artificielle : talks, stands et démonstrations.",
    photos: [photo("ai-day-2026", 1, "Échanges sur un stand de l'AI Day")],
  },
  {
    slug: "codingame-2026",
    name: "Soirée CodinGame",
    date: "2026-03-26",
    city: "Paris",
    involvement: "participant",
    description: "Soirée communautaire chez CodinGame.",
    photos: [photo("codingame-2026", 1, "Participants réunis pendant la soirée CodinGame")],
  },
];
