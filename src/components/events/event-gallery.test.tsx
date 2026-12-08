import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import { countByInvolvement } from "@/content/stats";
import type { TechEvent } from "@/content/types";

import { EventCard } from "./event-card";
import { EventGalleryLocal } from "./event-gallery";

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
  test("filtre par implication avec compteurs", async () => {
    const user = userEvent.setup();
    render(<EventGalleryLocal events={list} counts={countByInvolvement(list)} />);
    expect(screen.getAllByRole("article")).toHaveLength(3);
    await user.click(screen.getByRole("button", { name: "Speaker 1" }));
    expect(screen.getByRole("button", { name: "Speaker 1" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });

  test("filtre sans résultat : message", async () => {
    const user = userEvent.setup();
    render(<EventGalleryLocal events={list} counts={countByInvolvement(list)} />);
    await user.click(screen.getByRole("button", { name: "Bénévole 0" }));
    expect(screen.getByText("Aucun événement de ce type pour l'instant.")).toBeInTheDocument();
    expect(screen.queryAllByRole("article")).toHaveLength(0);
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
    await user.click(screen.getByRole("button", { name: "Voir les 3 photos de Événement 2025-03-01" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Fermer" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });
});
