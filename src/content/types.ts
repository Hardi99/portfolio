export const projectTypes = ["web", "library", "figma-plugin", "data"] as const;
export type ProjectType = (typeof projectTypes)[number];

export const projectTypeLabels: Record<ProjectType, string> = {
  web: "Site web",
  library: "Librairie",
  "figma-plugin": "Plugin Figma",
  data: "Data",
};

export const skillDomains = ["front", "back", "data", "outils"] as const;
export type SkillDomain = (typeof skillDomains)[number];

export type Skill = { name: string; domain: SkillDomain };

export type ProjectLinks = {
  demo?: string;
  repo?: string;
  npm?: string;
  figma?: string;
};

export type Project = {
  /** Nom du fichier MDX dans content/projects/ et segment d'URL /projets/[slug]. */
  slug: string;
  title: string;
  /** Une à deux phrases, affichées sur la carte et en meta description. */
  summary: string;
  type: ProjectType;
  techs: string[];
  year: number;
  /** Affiché dans la section « Projets » de l'accueil. */
  featured?: boolean;
  links: ProjectLinks;
  /** Chemin dans public/ (ex. /projects/mon-projet.png). */
  image?: string;
  /** Résultat concret du projet, en une phrase. */
  outcome?: string;
};

export type TimelineEntry = {
  /** Format AAAA-MM. */
  start: string;
  /** Format AAAA-MM, absent si en cours. */
  end?: string;
  title: string;
  organization: string;
  location?: string;
  highlights: string[];
  /** Visuel affiché en vignette à côté de l'entrée. */
  image?: { src: string; alt: string };
  /** Lien externe (vidéo, site de l'école…), ouvert dans un nouvel onglet. */
  link?: { label: string; href: string };
};

export const involvements = ["speaker", "hackathon", "bénévole", "participant"] as const;
export type Involvement = (typeof involvements)[number];

export const involvementLabels: Record<Involvement, string> = {
  speaker: "Speaker",
  hackathon: "Hackathon",
  bénévole: "Bénévole",
  participant: "Participant",
};

export type TechEvent = {
  /** Nom du dossier de photos dans public/events/ et identifiant stable. */
  slug: string;
  name: string;
  /** Format AAAA-MM-JJ. */
  date: string;
  city: string;
  involvement: Involvement;
  /** Résultat ou récompense (ex. « 2e place »). */
  result?: string;
  description: string;
  /** Ce que j'en retiens. */
  takeaway?: string;
  link?: { label: string; href: string };
  /** Affiché en priorité sur l'accueil. */
  featured?: boolean;
  photos: { src: string; alt: string }[];
};
