export const projectTypes = ["web", "library", "figma-plugin", "data"] as const;
export type ProjectType = (typeof projectTypes)[number];

export const projectTypeLabels: Record<ProjectType, string> = {
  web: "Site web",
  library: "Librairie",
  "figma-plugin": "Plugin Figma",
  data: "Data",
};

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
};

export type EventRole = "participant" | "bénévole" | "speaker" | "organisateur";

export type TechEvent = {
  name: string;
  /** Format AAAA-MM-JJ. */
  date: string;
  role: EventRole;
  location?: string;
  photos: { src: string; alt: string }[];
};
