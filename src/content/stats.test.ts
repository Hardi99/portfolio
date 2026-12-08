import { expect, test } from "vitest";
import {
  countByInvolvement,
  eventsByMonth,
  homeEvents,
  homeStats,
  orphanSkills,
  parseDay,
  projectsBySkill,
  skillGroups,
} from "./stats";
import type { Involvement, Project, TechEvent } from "./types";

function ev(
  date: string,
  involvement: Involvement,
  extra: Partial<TechEvent> = {},
): TechEvent {
  return {
    slug: `ev-${date}`,
    name: `Événement ${date}`,
    date,
    city: "Ville",
    involvement,
    description: "Description",
    photos: [],
    ...extra,
  };
}

function pj(slug: string, techs: string[], featured?: boolean): Project {
  return {
    slug,
    title: slug,
    summary: "Résumé",
    type: "web",
    techs,
    year: 2025,
    featured,
    links: {},
  };
}

test("parseDay ne dépend pas du fuseau", () => {
  expect(parseDay("2025-03-01")).toEqual({ year: 2025, month: 2, day: 1 });
});
test("projectsBySkill : correspondance exacte", () => {
  const list = [pj("a", ["PostgreSQL"]), pj("b", ["SQL", "Python"])];
  expect(projectsBySkill("SQL", list).map((p) => p.slug)).toEqual(["b"]);
});
test("orphanSkills liste les compétences sans projet", () => {
  expect(
    orphanSkills(
      [
        { name: "Go", domain: "back" },
        { name: "SQL", domain: "data" },
      ],
      [pj("b", ["SQL"])],
    ),
  ).toEqual(["Go"]);
});
test("skillGroups compte et exclut les domaines vides", () => {
  const g = skillGroups(
    [
      { name: "SQL", domain: "data" },
      { name: "React", domain: "front" },
    ],
    [pj("b", ["SQL"]), pj("c", ["SQL", "React"])],
  );
  expect(g.map((x) => x.domain)).toEqual(["front", "data"]);
  expect(g[1].skills).toEqual([{ name: "SQL", count: 2 }]);
});
test("eventsByMonth couvre de janvier de la première année à décembre de l'année courante", () => {
  const r = eventsByMonth([ev("2024-03-10", "participant")], { year: 2026, month: 4 });
  expect(r.years).toEqual([2024, 2025, 2026]);
  expect(r.cells).toHaveLength(36);
  expect(r.cells.find((c) => c.year === 2024 && c.month === 2)!.events).toHaveLength(1);
  expect(r.cells.find((c) => c.year === 2026 && c.month === 5)!.future).toBe(true);
  expect(r.cells.find((c) => c.year === 2026 && c.month === 4)!.future).toBe(false);
});
test("niveau plafonné à 3", () => {
  const four = ["01", "05", "10", "20"].map((d) => ev(`2025-06-${d}`, "participant"));
  expect(
    eventsByMonth(four, { year: 2025, month: 11 }).cells.find((c) => c.month === 5)!.level,
  ).toBe(3);
});
test("événement futur de l'année courante placé dans sa case", () => {
  const r = eventsByMonth([ev("2026-11-02", "speaker")], { year: 2026, month: 4 });
  expect(r.cells.find((c) => c.month === 10)!.events).toHaveLength(1);
});
test("aucun événement : seulement l'année courante, vide", () => {
  const r = eventsByMonth([], { year: 2026, month: 0 });
  expect(r.years).toEqual([2026]);
  expect(r.cells.every((c) => c.events.length === 0)).toBe(true);
});
test("countByInvolvement", () => {
  expect(
    countByInvolvement([
      ev("2025-01-01", "speaker"),
      ev("2025-02-01", "speaker"),
      ev("2025-03-01", "hackathon"),
    ]),
  ).toEqual({ all: 3, speaker: 2, hackathon: 1, bénévole: 0, participant: 0 });
});
test("homeEvents : mis en avant d'abord, puis les plus récents, 6 au maximum", () => {
  const list = [
    ev("2024-01-01", "participant", { slug: "old", featured: true }),
    ...["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07"].map(
      (m, i) => ev(`${m}-01`, "participant", { slug: `e${i}` }),
    ),
  ];
  expect(homeEvents(list).map((e) => e.slug)).toEqual(["old", "e6", "e5", "e4", "e3", "e2"]);
});
test("homeStats", () => {
  expect(
    homeStats(
      [pj("a", ["SQL"])],
      [ev("2024-05-01", "speaker"), ev("2025-05-01", "participant")],
      [
        { name: "SQL", domain: "data" },
        { name: "Go", domain: "back" },
      ],
    ),
  ).toEqual({ projects: 1, skills: 1, events: 2, talks: 1, since: 2024 });
  expect(homeStats([], [], []).since).toBeNull();
});
