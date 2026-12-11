"use client";

import Link from "next/link";
import { useState } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import { projectsBySkill, type SkillGroup } from "@/content/stats";
import type { Project } from "@/content/types";
import { TechIcon } from "@/components/tech-icon";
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
    <>
      {/* Une rangée de puces par domaine, au-dessus des projets : les compétences servent de filtre. */}
      <div className="mt-7 flex flex-col gap-2.5">
        {groups.map((group) => (
          <section
            key={group.domain}
            aria-labelledby={`skills-${group.domain}`}
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"
          >
            <h3
              id={`skills-${group.domain}`}
              className="shrink-0 font-mono text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase sm:w-[104px]"
            >
              {group.label}
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => {
                const pressed = active === skill.name;
                return (
                  <li key={skill.name}>
                    <button
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setActive(pressed ? null : skill.name)}
                      className={cn(
                        "inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-[13px]",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                        pressed
                          ? "border-brand/50 bg-brand/14 text-brand-ink"
                          : "border-border text-skill hover:bg-subtle",
                      )}
                    >
                      <TechIcon
                        name={skill.name}
                        className={pressed ? "text-brand-ink" : "text-muted-foreground"}
                      />
                      {skill.name}
                      <small
                        className={cn(
                          "font-mono text-[11px] font-normal",
                          pressed ? "text-brand-ink-muted" : "text-faint",
                        )}
                      >
                        {skill.count}
                      </small>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* `.hintbar` : 13 px, 16 px sous les compétences. Les liens font moins de 24 px de haut
          mais sont espacés d'au moins 24 px (exception d'espacement du critère 2.5.8). */}
      <p
        role="status"
        aria-live="polite"
        className="mt-4 flex min-h-[22px] flex-wrap items-center gap-2.5 text-[13px] text-muted-foreground"
      >
        {active === null ? (
          <span>Clique sur une compétence pour voir les projets qui la prouvent.</span>
        ) : (
          <>
            <span>
              <b className="font-medium text-foreground">{active}</b>
              {n === 0
                ? " · aucun projet mis en avant"
                : ` · prouvé par ${n} projet${n > 1 ? "s" : ""}`}
            </span>
            {n > 0 ? (
              <button
                type="button"
                onClick={() => setActive(null)}
                className="text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Tout afficher
              </button>
            ) : null}
            <Link
              href={`/projets?tech=${encodeURIComponent(techSlug(active))}`}
              className="text-brand hover:underline"
            >
              Voir sur la page projets →
            </Link>
          </>
        )}
      </p>

      {/* `.projects` : 2 colonnes, 14 px d'écart. */}
      <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            highlightTech={active ?? undefined}
            state={active === null ? "default" : matchSlugs.has(project.slug) ? "match" : "dim"}
          />
        ))}
      </div>
    </>
  );
}
