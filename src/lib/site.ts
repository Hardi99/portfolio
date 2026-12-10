// Informations du site, réutilisées dans les métadonnées, l'en-tête et le pied de page.
export const site = {
  name: "Hardi Tabuna",
  /** Adresse de production : base des URL absolues (aperçus, sitemap). */
  url: "https://hardi-tabuna.vercel.app",
  role: "Software engineer & développeur",
  description:
    "Portfolio de Hardi Tabuna, software engineer et développeur full-stack à Paris, disponible immédiatement : projets, événements, parcours et contact.",
  email: "contact@example.com",
  city: "Paris",
  /** Badge du hero. Retirer la ligne pour le masquer. */
  availability: "Disponible immédiatement",
  cvUrl: "/cv.pdf",
  links: {
    github: "https://github.com/Hardi99",
    linkedin: "https://www.linkedin.com/in/hardi-tabuna/",
  },
} as const;

export const navigation = [
  { href: "/#competences", label: "Compétences" },
  { href: "/#communaute", label: "Communauté" },
  { href: "/#parcours", label: "Parcours" },
  { href: "/#contact", label: "Contact" },
] as const;
