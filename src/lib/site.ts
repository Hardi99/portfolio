// Informations du site, réutilisées dans les métadonnées, l'en-tête et le pied de page.
// À compléter : nom complet, email, liens.
export const site = {
  name: "Hardi",
  role: "Software engineer & développeur",
  description:
    "Portfolio de Hardi, software engineer et développeur : projets, parcours et contact.",
  email: "contact@example.com",
  city: "Paris",
  cvUrl: "/cv.pdf",
  links: {
    github: "https://github.com",
    linkedin: "https://www.linkedin.com",
  },
} as const;

export const navigation = [
  { href: "/#competences", label: "Compétences" },
  { href: "/#communaute", label: "Communauté" },
  { href: "/#parcours", label: "Parcours" },
  { href: "/#contact", label: "Contact" },
] as const;
