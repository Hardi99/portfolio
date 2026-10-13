/** Identifiant d'URL d'une techno : « Tailwind CSS » → « tailwind-css ». */
export function techSlug(tech: string): string {
  return tech
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9.+#-]/g, "");
}
