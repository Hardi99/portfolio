"use client";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useState } from "react";

import { involvementLabels, involvements, type Involvement, type TechEvent } from "@/content/types";
import { chipClass, chipCountClass } from "@/components/ui/styles";

import { EventCard } from "./event-card";

const lightboxLabels = {
  Previous: "Photo précédente",
  Next: "Photo suivante",
  Close: "Fermer",
  Slide: "photo",
  Carousel: "carrousel",
  Lightbox: "Galerie photo",
  "Photo gallery": "Galerie photo",
  "{index} of {total}": "{index} sur {total}",
};

type Filter = Involvement | "all";
type Counts = Record<Filter, number>;

export function EventGallery({
  events,
  filter,
  onFilterChange,
  counts,
}: {
  events: TechEvent[];
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  counts: Counts;
}) {
  const [lightbox, setLightbox] = useState<{ open: boolean; slides: { src: string; alt: string }[] }>({
    open: false,
    slides: [],
  });
  const shown = filter === "all" ? events : events.filter((e) => e.involvement === filter);
  const chips: { value: Filter; label: string }[] = [
    { value: "all", label: "Tous" },
    ...involvements.map((value) => ({ value, label: involvementLabels[value] })),
  ];

  return (
    <div>
      {/* `.roles` puis `.events` (3 colonnes, 14 px d'écart). */}
      <div className="flex flex-wrap gap-1.5">
        {chips.map(({ value, label }) => {
          const pressed = filter === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={pressed}
              onClick={() => onFilterChange(value)}
              className={chipClass(pressed)}
            >
              {label} <small className={chipCountClass}>{counts[value]}</small>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-3.5">
        {shown.length === 0 ? (
          <p className="text-[13px] text-muted-foreground">
            Aucun événement de ce type pour l&apos;instant.
          </p>
        ) : (
          <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3">
            {shown.map((event) => (
              <EventCard
                key={event.slug}
                event={event}
                onOpenPhotos={() => setLightbox({ open: true, slides: event.photos })}
              />
            ))}
          </div>
        )}
      </div>

      <Lightbox
        open={lightbox.open}
        close={() => setLightbox((s) => ({ ...s, open: false }))}
        slides={lightbox.slides}
        labels={lightboxLabels}
      />
    </div>
  );
}

export function EventGalleryLocal({ events, counts }: { events: TechEvent[]; counts: Counts }) {
  const [filter, setFilter] = useState<Filter>("all");
  return <EventGallery events={events} filter={filter} onFilterChange={setFilter} counts={counts} />;
}
