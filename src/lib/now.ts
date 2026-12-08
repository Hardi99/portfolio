import { cacheLife } from "next/cache";

// Avec cacheComponents, lire l'heure dans un Server Component bloque le prérendu.
// Forme documentée (« Random values and timestamps ») : mettre le résultat en cache.
// Le mois change rarement : la page reste statique et se régénère au plus toutes les heures.
export async function getNow(): Promise<{ year: number; month: number }> {
  "use cache";
  cacheLife("hours");
  const parts = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());
  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value) - 1;
  return { year, month };
}
