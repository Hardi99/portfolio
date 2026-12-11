import type { TechEvent } from "./types";

// Les photos vivent dans public/events/<slug>/, numérotées 1.jpg, 2.jpg…
const photo = (slug: string, n: number, alt: string) => ({
  src: `/events/${slug}/${n}.jpg`,
  alt,
});

export const events: TechEvent[] = [
  {
    slug: "le-reacteur-2023",
    name: "Bootcamp Le Reacteur",
    date: "2023-07-01",
    city: "Paris",
    involvement: "participant",
    description: "Bootcamp de développement web et mobile : apprendre à coder, mais jamais seul.",
    video: {
      youtubeId: "59XH_-eMQhE",
      title: "Bienvenue au Reacteur, formations de haut niveau pour apprendre à coder",
    },
    photos: [
      photo(
        "le-reacteur-2023",
        1,
        "Affiche du Reacteur : un élève code aux côtés de son formateur, « Apprendre à coder, oui ! Mais jamais seul »",
      ),
    ],
  },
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
    city: "Nantes",
    involvement: "participant",
    description:
      "Conférence de Angular Devs France : accessibilité, httpResource, SSR et hydratation au programme.",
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
    involvement: "bénévole",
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
    involvement: "bénévole",
    description: "Journée consacrée à l'intelligence artificielle : talks, stands et démonstrations.",
    photos: [photo("ai-day-2026", 1, "Échanges sur un stand de l'AI Day")],
  },
  {
    slug: "codingame-2026",
    name: "Soirée CodinGame chez Steamulo",
    date: "2026-03-26",
    city: "Paris",
    involvement: "participant",
    description: "Des défis de code pour le plaisir, avec des chèques cadeaux à gagner.",
    photos: [photo("codingame-2026", 1, "Participants réunis pendant la soirée CodinGame")],
  },
];
