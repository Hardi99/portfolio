"use client";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useState } from "react";

import { involvementLabels, involvements, type Involvement, type TechEvent } from "@/content/types";
import { cn } from "@/lib/utils";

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
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {chips.map(({ value, label }) => {
          const pressed = filter === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={pressed}
              onClick={() => onFilterChange(value)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                pressed ? "bg-brand/15 ring-2 ring-brand/40" : "hover:bg-brand/15",
              )}
            >
              {label} <span className="font-mono text-xs text-muted-foreground">{counts[value]}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {shown.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aucun événement de ce type pour l&apos;instant.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
