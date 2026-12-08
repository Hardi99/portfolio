import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import type { SkillGroup } from "@/content/stats";
import type { Project } from "@/content/types";

import { SkillExplorer } from "./skill-explorer";

const make = (slug: string, techs: string[]): Project => ({
  slug,
  title: `Projet ${slug}`,
  summary: `Résumé ${slug}`,
  type: "web",
  techs,
  year: 2025,
  featured: true,
  links: {},
});

const projects = [
  make("a", ["React", "TypeScript"]),
  make("b", ["TypeScript"]),
  make("c", ["Python"]),
];

const groups: SkillGroup[] = [
  {
    domain: "front",
    label: "Front",
    skills: [
      { name: "React", count: 1 },
      { name: "TypeScript", count: 2 },
    ],
  },
  {
    domain: "back",
    label: "Back",
    skills: [
      { name: "Python", count: 1 },
      { name: "Go", count: 0 },
      { name: "C#", count: 0 },
    ],
  },
];

function setup() {
  const user = userEvent.setup();
  render(<SkillExplorer groups={groups} projects={projects} />);
  return user;
}

const states = () =>
  ["a", "b", "c"].map((s) => screen.getByTestId(`project-${s}`).getAttribute("data-state"));

describe("SkillExplorer", () => {
  test("cliquer une compétence met en avant ses projets", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: /TypeScript/ }));
    expect(screen.getByRole("button", { name: /TypeScript/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("project-a")).toHaveAttribute("data-state", "match");
    expect(screen.getByTestId("project-c")).toHaveAttribute("data-state", "dim");
    expect(screen.getByRole("status")).toHaveTextContent("TypeScript · prouvé par 2 projets");
    expect(screen.getByRole("link", { name: /Voir sur la page projets/ })).toHaveAttribute(
      "href",
      "/projets?tech=typescript",
    );
  });

  test("état initial : message d'invite et tous les projets par défaut", () => {
    setup();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Clique sur une compétence pour voir les projets qui la prouvent.",
    );
    expect(states()).toEqual(["default", "default", "default"]);
  });

  test("second clic réinitialise", async () => {
    const user = setup();
    const button = screen.getByRole("button", { name: /TypeScript/ });
    await user.click(button);
    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(states()).toEqual(["default", "default", "default"]);
  });

  test("« Tout afficher » réinitialise", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: /TypeScript/ }));
    await user.click(screen.getByRole("button", { name: "Tout afficher" }));
    expect(screen.getByRole("button", { name: /TypeScript/ })).toHaveAttribute("aria-pressed", "false");
    expect(states()).toEqual(["default", "default", "default"]);
    expect(screen.queryByRole("button", { name: "Tout afficher" })).not.toBeInTheDocument();
  });

  test("compétence sans projet mis en avant : propose le lien /projets", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: /Go/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Go · aucun projet mis en avant");
    expect(screen.getByRole("link", { name: /Voir sur la page projets/ })).toHaveAttribute(
      "href",
      "/projets?tech=go",
    );
  });

  test("nom spécial : lien slugifié et encodé", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: /C#/ }));
    expect(screen.getByRole("link", { name: /Voir sur la page projets/ })).toHaveAttribute(
      "href",
      "/projets?tech=c%23",
    );
  });

  test("compétence prouvée par un projet non affiché : « aucun projet mis en avant » et lien /projets", async () => {
    const user = userEvent.setup();
    // Seul le projet « a » est mis en avant ; « Python » est prouvée par « c » (non affiché).
    render(<SkillExplorer groups={groups} projects={[projects[0]]} />);
    await user.click(screen.getByRole("button", { name: /Python/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Python · aucun projet mis en avant");
    expect(screen.getByRole("link", { name: /Voir sur la page projets/ })).toHaveAttribute(
      "href",
      "/projets?tech=python",
    );
    expect(screen.queryByTestId("project-c")).toBeNull();
    expect(screen.getByTestId("project-a")).toHaveAttribute("data-state", "dim");
  });
});
