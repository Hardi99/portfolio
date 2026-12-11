"use client";

import { AnimatePresence, m } from "motion/react";
import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";

import { MotionProvider } from "@/components/motion/motion-provider";
import { ProjectCard } from "@/components/projects/project-card";
import { projectTypeLabels, projectTypes, type Project } from "@/content/types";
import { chipClass } from "@/components/ui/styles";
import { techSlug } from "@/lib/tech";

const filterParsers = {
  tech: parseAsString,
  type: parseAsStringLiteral(projectTypes),
};

type ProjectExplorerProps = {
  projects: Project[];
  techs: string[];
};

export function ProjectExplorer({ projects, techs }: ProjectExplorerProps) {
  // Les filtres vivent dans l'URL (?tech=react&type=library) pour être partageables.
  const [{ tech, type }, setFilters] = useQueryStates(filterParsers);

  const visibleProjects = projects.filter(
    (project) =>
      (!type || project.type === type) &&
      (!tech || project.techs.some((t) => techSlug(t) === tech)),
  );
  // L'URL porte le slug ; ProjectCard compare le nom affiché.
  const highlightTech = tech
    ? techs.find((t) => techSlug(t) === tech)
    : undefined;
  const availableTypes = projectTypes.filter((t) =>
    projects.some((p) => p.type === t),
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <FilterGroup label="Type">
          <FilterButton
            active={!type}
            onClick={() => setFilters({ type: null })}
          >
            Tous
          </FilterButton>
          {availableTypes.map((t) => (
            <FilterButton
              key={t}
              active={type === t}
              onClick={() => setFilters({ type: t })}
            >
              {projectTypeLabels[t]}
            </FilterButton>
          ))}
        </FilterGroup>
        <FilterGroup label="Technologie">
          <FilterButton
            active={!tech}
            onClick={() => setFilters({ tech: null })}
          >
            Toutes
          </FilterButton>
          {techs.map((t) => (
            <FilterButton
              key={t}
              active={tech === techSlug(t)}
              onClick={() => setFilters({ tech: techSlug(t) })}
            >
              {t}
            </FilterButton>
          ))}
        </FilterGroup>
      </div>

      <p className="text-[13px] text-muted-foreground" aria-live="polite">
        {visibleProjects.length} projet{visibleProjects.length > 1 ? "s" : ""}
      </p>

      {/* Motion n'est chargé que sur cette page, pour l'animation des cartes au filtrage. */}
      <MotionProvider>
        <m.ul layout className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <m.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                <ProjectCard
                  project={project}
                  state="default"
                  highlightTech={highlightTech}
                />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
      </MotionProvider>

      {visibleProjects.length === 0 && (
        <p className="text-muted-foreground">
          Aucun projet ne correspond à ces filtres.{" "}
          <button
            type="button"
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground"
            onClick={() => setFilters({ tech: null, type: null })}
          >
            Tout afficher
          </button>
        </p>
      )}
    </div>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-1.5"
    >
      <span className="mr-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
        {label}
      </span>
      {children}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={chipClass(active)}
    >
      {children}
    </button>
  );
}
