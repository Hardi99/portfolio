// Informations du site, réutilisées dans les métadonnées, l'en-tête et le pied de page.
// À compléter : nom complet, email, liens.
export const site = {
  name: "Hardi",
  role: "Software engineer & développeur",
  description:
    "Portfolio de Hardi, software engineer et développeur : projets, parcours et contact.",
  email: "contact@example.com",
  links: {
    github: "https://github.com",
    linkedin: "https://www.linkedin.com",
  },
} as const;

export const navigation = [
  { href: "/projets", label: "Projets" },
  { href: "/#parcours", label: "Parcours" },
  { href: "/#engagement", label: "Engagement" },
  { href: "/#contact", label: "Contact" },
] as const;
