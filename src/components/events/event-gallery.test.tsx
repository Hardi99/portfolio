import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import { countByInvolvement } from "@/content/stats";
import type { TechEvent } from "@/content/types";

import { EventCard } from "./event-card";
import { EventGallery, EventGalleryLocal } from "./event-gallery";

const photo = (n: number) => ({ src: `/events/_placeholder/${n}.jpg`, alt: `Photo ${n}` });

const ev = (
  date: string,
  involvement: TechEvent["involvement"],
  extra: Partial<TechEvent> = {},
): TechEvent => ({
  slug: `ev-${date}`,
  name: `Événement ${date}`,
  date,
  city: "Paris",
  involvement,
  description: "Description",
  photos: [],
  ...extra,
});

const list: TechEvent[] = [
  ev("2025-03-01", "speaker", { photos: [photo(1), photo(2), photo(3)] }),
  ev("2025-02-01", "participant"),
  ev("2025-01-01", "hackathon", { result: "2e place" }),
];

describe("EventGallery", () => {
  test("une implication sans événement n'a pas de puce de filtre", () => {
    render(<EventGalleryLocal events={list} counts={countByInvolvement(list)} />);
    expect(screen.queryByRole("button", { name: /^Bénévole/ })).toBeNull();
    expect(screen.getByRole("button", { name: "Tous 3" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Speaker 1" })).toBeInTheDocument();
  });

  test("filtre par implication avec compteurs", async () => {
    const user = userEvent.setup();
    render(<EventGalleryLocal events={list} counts={countByInvolvement(list)} />);
    expect(screen.getAllByRole("article")).toHaveLength(3);
    await user.click(screen.getByRole("button", { name: "Speaker 1" }));
    expect(screen.getByRole("button", { name: "Speaker 1" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });

  test("filtre sans résultat (ex. ?role=bénévole dans l'URL) : message", () => {
    render(
      <EventGallery
        events={list}
        counts={countByInvolvement(list)}
        filter="bénévole"
        onFilterChange={() => {}}
      />,
    );
    expect(screen.getByText("Aucun événement de ce type pour l'instant.")).toBeInTheDocument();
    expect(screen.queryAllByRole("article")).toHaveLength(0);
  });

  test("événement avec vidéo : la vignette annonce photos et vidéo", () => {
    render(
      <EventCard
        event={{
          ...ev("2023-07-01", "participant"),
          photos: [photo(1)],
          video: { youtubeId: "abc", title: "Vidéo" },
        }}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Voir 1 photo · 1 vidéo de Événement 2023-07-01" }),
    ).toBeInTheDocument();
  });

  test("événement sans photo : pas de bouton galerie", () => {
    render(<EventCard event={{ ...ev("2025-01-01", "participant"), photos: [] }} />);
    expect(screen.queryByRole("button", { name: /photo/ })).toBeNull();
    expect(screen.queryByText(/0 photo/)).toBeNull();
  });

  test("date affichée sans dérive de fuseau", () => {
    render(<EventCard event={ev("2025-03-01", "participant")} />);
    // Date et ville sont aux deux extrémités de la ligne (`.ev .meta`).
    expect(screen.getByText("MARS 2025")).toBeInTheDocument();
    expect(screen.getByText("Paris")).toBeInTheDocument();
  });

  test("ouvrir la galerie", async () => {
    const user = userEvent.setup();
    render(<EventGalleryLocal events={list} counts={countByInvolvement(list)} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Voir 3 photos de Événement 2025-03-01" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Fermer" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });

  test("accueil : les compteurs correspondent aux cartes affichées (limite de 6)", async () => {
    const user = userEvent.setup();
    const many: TechEvent[] = [
      ...Array.from({ length: 8 }, (_, i) => ev(`2025-0${i + 1}-01`, "participant")),
      ev("2024-01-01", "bénévole"),
      ev("2024-02-01", "bénévole"),
      ev("2024-03-01", "speaker"),
    ];
    const counts = countByInvolvement(many);
    render(<EventGalleryLocal events={many} counts={counts} limit={6} />);
    for (const [name, value] of [
      ["Tous", counts.all],
      ["Participant", counts.participant],
      ["Bénévole", counts["bénévole"]],
      ["Speaker", counts.speaker],
    ] as const) {
      await user.click(screen.getByRole("button", { name: `${name} ${value}` }));
      expect(screen.queryAllByRole("article")).toHaveLength(Math.min(value, 6));
    }
    expect(counts.all).toBeGreaterThan(6);
    expect(screen.getByRole("status")).toHaveTextContent("1 événement affiché");
  });

  test("sans limite : toute la liste, annonce au pluriel hors de la grille", () => {
    render(<EventGalleryLocal events={list} counts={countByInvolvement(list)} />);
    expect(screen.getByRole("status")).toHaveTextContent("3 événements affichés");
    expect(screen.getByRole("group", { name: "Filtrer par implication" })).toBeInTheDocument();
    expect(document.querySelector("[aria-live]")).toBeNull();
  });
});
