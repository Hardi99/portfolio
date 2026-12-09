import { involvementLabels, involvements, type Involvement, type TechEvent } from "@/content/types";
import { chipClass, chipCountClass } from "@/components/ui/styles";

import { EventCard } from "./event-card";

/**
 * Rendu statique de la galerie pendant que le filtre lit l'URL (fallback de <Suspense>).
 * Même rangée de puces (« Tous » activée) et même grille que EventGallery : pas de décalage.
 */
export function EventGalleryStatic({
  events,
  counts,
}: {
  events: TechEvent[];
  counts: Record<Involvement | "all", number>;
}) {
  const chips = [
    { value: "all" as const, label: "Tous" },
    // Une implication sans événement ne sert pas de filtre : on la masque.
    ...involvements
      .filter((value) => counts[value] > 0)
      .map((value) => ({ value, label: involvementLabels[value] })),
  ];
  return (
    <div>
      <div role="group" aria-label="Filtrer par implication" className="flex flex-wrap gap-1.5">
        {chips.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            disabled
            aria-pressed={value === "all"}
            className={chipClass(value === "all")}
          >
            {label} <small className={chipCountClass}>{counts[value]}</small>
          </button>
        ))}
      </div>
      <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2 md:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.slug} event={event} />
        ))}
      </div>
    </div>
  );
}
