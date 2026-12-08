"use client";

import Link from "next/link";
import { useState } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import { projectsBySkill, type SkillGroup } from "@/content/stats";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { techSlug } from "@/lib/tech";

export function SkillExplorer({
  groups,
  projects,
}: {
  groups: SkillGroup[];
  projects: Project[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const matching = active ? projectsBySkill(active, projects) : [];
  const matchSlugs = new Set(matching.map((p) => p.slug));
  const n = matching.length;

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <section key={group.domain}>
            <h3 className="mb-3 text-sm font-medium text-muted-foreground">{group.label}</h3>
            <ul className="flex flex-col gap-2">
              {group.skills.map((skill) => {
                const pressed = active === skill.name;
                return (
                  <li key={skill.name}>
                    <button
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setActive(pressed ? null : skill.name)}
                      className={cn(
                        "flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 text-left text-sm transition-opacity duration-300 motion-reduce:transition-none",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                        pressed ? "bg-brand/15 ring-2 ring-brand/40" : "hover:bg-brand/15",
                      )}
                    >
                      <span>{skill.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{skill.count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <p
        role="status"
        aria-live="polite"
        className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"
      >
        {active === null ? (
          <span className="text-muted-foreground">
            Clique sur une compétence pour voir les projets qui la prouvent.
          </span>
        ) : (
          <>
            <span className="text-foreground">
              {n === 0
                ? `${active} · aucun projet mis en avant`
                : `${active} · prouvé par ${n} projet${n > 1 ? "s" : ""}`}
            </span>
            {n > 0 ? (
              <button
                type="button"
                onClick={() => setActive(null)}
                className="min-h-11 underline underline-offset-4"
              >
                Tout afficher
              </button>
            ) : null}
            <Link
              href={`/projets?tech=${encodeURIComponent(techSlug(active))}`}
              className="inline-flex min-h-11 items-center text-brand underline underline-offset-4"
            >
              Voir sur la page projets →
            </Link>
          </>
        )}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            highlightTech={active ?? undefined}
            state={active === null ? "default" : matchSlugs.has(project.slug) ? "match" : "dim"}
          />
        ))}
      </div>
    </div>
  );
}
