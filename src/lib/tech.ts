/** Identifiant d'URL d'une techno : « Tailwind CSS » → « tailwind-css », « Accessibilité » → « accessibilite ». */
export function techSlug(tech: string): string {
  return tech
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9.+#-]/g, "");
}
