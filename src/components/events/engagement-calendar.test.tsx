import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import type { TechEvent } from "@/content/types";

import { EngagementCalendar } from "./engagement-calendar";

// Le total est rendu en deux morceaux (« <b>2 événements</b> en 1 an ») : on compare le texte complet du paragraphe.
const byFullText = (text: string) => (_: string, el: Element | null) =>
  el?.tagName === "P" && el.textContent === text;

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

describe("EngagementCalendar", () => {
  test("une case par mois et libellé accessible", () => {
    render(
      <EngagementCalendar
        events={[
          ev("2025-03-10", "participant", { name: "React Paris" }),
          ev("2025-03-20", "participant", { name: "Meetup a11y" }),
        ]}
        now={{ year: 2025, month: 11 }}
      />,
    );
    expect(screen.getByRole("group", { name: "Calendrier des événements" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "mars 2025 : 2 événements, React Paris et Meetup a11y" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "avril 2025 : aucun événement" })).toBeInTheDocument();
  });

  test("focus ou clic → détail annoncé", async () => {
    const user = userEvent.setup();
    render(
      <EngagementCalendar
        events={[
          ev("2025-03-10", "participant", { name: "React Paris" }),
          ev("2025-03-20", "participant", { name: "Meetup a11y" }),
        ]}
        now={{ year: 2025, month: 11 }}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Survole ou sélectionne un mois pour voir ses événements.",
    );
    await user.click(screen.getByRole("button", { name: /^mars 2025/ }));
    expect(screen.getByRole("status")).toHaveTextContent("mars 2025 · React Paris · Meetup a11y");
  });

  test("un seul événement : libellé au singulier", () => {
    render(
      <EngagementCalendar
        events={[ev("2025-03-10", "speaker", { name: "React Paris" })]}
        now={{ year: 2025, month: 11 }}
      />,
    );
    expect(
      screen.getByRole("button", { name: "mars 2025 : 1 événement, React Paris" }),
    ).toBeInTheDocument();
  });

  test("mois futurs vides inertes", () => {
    render(<EngagementCalendar events={[ev("2026-01-05", "speaker")]} now={{ year: 2026, month: 0 }} />);
    expect(screen.queryByRole("button", { name: /^juin 2026/ })).toBeNull();
  });

  test("mois futur avec événement : bouton actif", () => {
    render(
      <EngagementCalendar
        events={[ev("2026-06-05", "speaker", { name: "Conf" })]}
        now={{ year: 2026, month: 0 }}
      />,
    );
    expect(screen.getByRole("button", { name: "juin 2026 : 1 événement, Conf" })).toBeInTheDocument();
  });

  test("total calculé : une année", () => {
    render(
      <EngagementCalendar
        events={[ev("2025-03-10", "participant"), ev("2025-05-10", "participant")]}
        now={{ year: 2025, month: 11 }}
      />,
    );
    expect(screen.getByText(byFullText("2 événements en 1 an"))).toBeInTheDocument();
  });

  test("total calculé : plusieurs années", () => {
    render(
      <EngagementCalendar
        events={[ev("2024-03-10", "participant"), ev("2025-05-10", "participant")]}
        now={{ year: 2025, month: 11 }}
      />,
    );
    expect(screen.getByText(byFullText("2 événements en 2 ans"))).toBeInTheDocument();
  });

  test("aucun événement : message vide", () => {
    render(<EngagementCalendar events={[]} now={{ year: 2026, month: 3 }} />);
    expect(screen.getByText("Aucun événement pour l'instant")).toBeInTheDocument();
  });

  // Mobile : cases carrées de ~21 px espacées de 4 px, soit plus de 24 px de centre à centre
  // (exception d'espacement du critère 2.5.8). Dès `sm` : 24 px minimum.
  test("cases carrées sur mobile, 24 px dès sm, texte lisible sur les niveaux pleins", () => {
    render(
      <EngagementCalendar
        events={[
          ev("2025-03-10", "participant"),
          ev("2025-03-11", "participant"),
          ev("2025-03-12", "participant"),
        ]}
        now={{ year: 2025, month: 11 }}
      />,
    );
    const cell = screen.getByRole("button", { name: /^mars 2025/ });
    expect(cell).toHaveClass(
      "aspect-square",
      "sm:min-h-6",
      "sm:min-w-6",
      "bg-brand",
      "text-background",
    );
    expect(screen.getByRole("button", { name: "avril 2025 : aucun événement" })).toHaveClass(
      "text-foreground",
    );
  });

  test("le survol met à jour l'affichage mais pas l'annonce", async () => {
    const user = userEvent.setup();
    render(<EngagementCalendar events={[ev("2025-03-10", "participant", { name: "React Paris" })]} now={{ year: 2025, month: 11 }} />);
    await user.hover(screen.getByRole("button", { name: /^mars 2025/ }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "Survole ou sélectionne un mois pour voir ses événements.",
    );
    expect(screen.getByText("mars 2025", { selector: "b" })).toBeInTheDocument();
    await user.unhover(screen.getByRole("button", { name: /^mars 2025/ }));
    expect(screen.queryByText("mars 2025", { selector: "b" })).toBeNull();
  });

  test("mois avec événement : point visible sous `sm` (indice non coloré)", () => {
    render(<EngagementCalendar events={[ev("2025-03-10", "participant")]} now={{ year: 2025, month: 11 }} />);
    const dot = (name: RegExp) =>
      screen.getByRole("button", { name }).querySelector("span.rounded-full");
    expect(dot(/^mars 2025/)).toHaveClass("sm:hidden");
    expect(dot(/^avril 2025/)).toBeNull();
  });
});
