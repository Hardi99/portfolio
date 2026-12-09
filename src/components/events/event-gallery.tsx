"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { homeEvents } from "@/content/stats";
import { involvementLabels, involvements, type Involvement, type TechEvent } from "@/content/types";
import { chipClass, chipCountClass } from "@/components/ui/styles";

import { EventCard } from "./event-card";

const EventLightbox = dynamic(() => import("./event-lightbox"), { ssr: false });

type Filter = Involvement | "all";
type Counts = Record<Filter, number>;

export function EventGallery({
  events,
  filter,
  onFilterChange,
  counts,
  limit,
}: {
  events: TechEvent[];
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  counts: Counts;
  /** Nombre maximal de cartes (accueil) : le filtre agit sur toute la liste, puis on tronque. */
  limit?: number;
}) {
  const [lightbox, setLightbox] = useState<{
    opened: boolean;
    open: boolean;
    slides: { src: string; alt: string }[];
  }>({ opened: false, open: false, slides: [] });
  const filtered = filter === "all" ? events : events.filter((e) => e.involvement === filter);
  const shown = limit === undefined ? filtered : homeEvents(filtered, limit);
  const chips: { value: Filter; label: string }[] = [
    { value: "all", label: "Tous" },
    // Une implication sans événement ne sert pas de filtre : on la masque.
    ...involvements
      .filter((value) => counts[value] > 0)
      .map((value) => ({ value, label: involvementLabels[value] })),
  ];

  return (
    <div>
      {/* `.roles` puis `.events` (3 colonnes, 14 px d'écart). */}
      <div role="group" aria-label="Filtrer par implication" className="flex flex-wrap gap-1.5">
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

      {/* L'annonce se limite à ce message : la grille n'est pas une zone live. */}
      <p role="status" className="sr-only">
        {shown.length} événement{shown.length > 1 ? "s" : ""} affiché{shown.length > 1 ? "s" : ""}
      </p>

      <div className="mt-3.5">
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
                onOpenPhotos={() => setLightbox({ opened: true, open: true, slides: event.photos })}
              />
            ))}
          </div>
        )}
      </div>

      {lightbox.opened ? (
        <EventLightbox
          open={lightbox.open}
          close={() => setLightbox((s) => ({ ...s, open: false }))}
          slides={lightbox.slides}
        />
      ) : null}
    </div>
  );
}

export function EventGalleryLocal({
  events,
  counts,
  limit,
}: {
  events: TechEvent[];
  counts: Counts;
  limit?: number;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  return (
    <EventGallery
      events={events}
      filter={filter}
      onFilterChange={setFilter}
      counts={counts}
      limit={limit}
    />
  );
}
