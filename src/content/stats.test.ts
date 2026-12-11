import { expect, test } from "vitest";
import {
  countByInvolvement,
  eventsByYear,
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
test("eventsByYear : années récentes d'abord, années vides omises", () => {
  const r = eventsByYear([
    ev("2023-07-01", "participant"),
    ev("2025-03-13", "hackathon"),
    ev("2025-12-08", "bénévole"),
  ]);
  expect(r.map((g) => g.year)).toEqual([2025, 2023]);
  expect(r[0].events.map((e) => e.date)).toEqual(["2025-12-08", "2025-03-13"]);
});
test("eventsByYear : aucun événement, aucune année", () => {
  expect(eventsByYear([])).toEqual([]);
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
test("homeEvents : les mis en avant sont retenus, mais l'affichage reste chronologique", () => {
  const list = [
    ev("2024-01-01", "participant", { slug: "old", featured: true }),
    ...["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07"].map(
      (m, i) => ev(`${m}-01`, "participant", { slug: `e${i}` }),
    ),
  ];
  expect(homeEvents(list).map((e) => e.slug)).toEqual(["e6", "e5", "e4", "e3", "e2", "old"]);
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
