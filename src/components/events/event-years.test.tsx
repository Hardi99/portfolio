import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";

import type { TechEvent } from "@/content/types";

import { EventYears } from "./event-years";

const ev = (date: string, name: string): TechEvent => ({
  slug: name,
  name,
  date,
  city: "Paris",
  involvement: "bénévole",
  description: "",
  photos: [],
});

test("une ligne par année ayant des événements, la plus récente d'abord", () => {
  render(
    <EventYears
      events={[ev("2023-07-01", "Bootcamp"), ev("2025-12-08", "Summit"), ev("2025-03-13", "Hackathon")]}
    />,
  );
  const list = screen.getByRole("list", { name: "Événements par année" });
  const rows = within(list).getAllByRole("listitem").filter((li) => li.parentElement === list);
  expect(rows.map((row) => row.textContent?.slice(0, 4))).toEqual(["2025", "2023"]);
  expect(rows[0]).toHaveTextContent("2 événements");
  expect(rows[0]).toHaveTextContent(/DÉC.*Summit.*Bénévole.*MARS.*Hackathon/);
});

test("aucun événement : un message à la place de la liste", () => {
  render(<EventYears events={[]} />);
  expect(screen.queryByRole("list")).toBeNull();
  expect(screen.getByText("Aucun événement pour l'instant.")).toBeInTheDocument();
});
