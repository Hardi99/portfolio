import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { TechIcon } from "@/components/tech-icon";
import { projectTypeLabels, type Project } from "@/content/types";
import { cn } from "@/lib/utils";

export type ProjectCardState = "default" | "match" | "dim";

// `.pj` de la maquette. Seuls transform et opacity sont animés.
export function ProjectCard({
  project,
  state = "default",
  highlightTech,
}: {
  project: Project;
  state?: ProjectCardState;
  highlightTech?: string;
}) {
  return (
    <article
      data-testid={`project-${project.slug}`}
      data-state={state}
      className={cn(
        "group/project relative h-full overflow-hidden rounded-[12px] border bg-card text-card-foreground",
        "transition-[transform,opacity] duration-300 hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        state === "match"
          ? "border-brand/60 ring-3 ring-brand/12"
          : "border-border hover:border-border-strong",
        state === "dim" && "opacity-50",
      )}
    >
      <div className="relative h-[130px] w-full bg-gradient-to-br from-muted to-border">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 640px) 424px, 100vw"
            className="object-cover object-top"
          />
        ) : null}
        <span className="absolute top-3 left-3 rounded-[99px] bg-scrim/35 px-2 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-on-scrim uppercase backdrop-blur-[6px]">
          {projectTypeLabels[project.type]}
        </span>
      </div>
      <div className="px-4 pt-3.5 pb-4">
        <h3 className="flex justify-between gap-2 text-[15px] font-semibold text-foreground">
          {/* Le lien couvre toute la carte via le pseudo-élément. */}
          <Link
            href={`/projets/${project.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-[12px] focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-brand"
          >
            {project.title}
          </Link>
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        </h3>
        <p className="mt-[5px] text-[13.5px] leading-[1.55] text-muted-foreground">
          {project.summary}
        </p>
        {project.outcome ? (
          <p className="mt-2 flex gap-1.5 text-[12.5px] leading-[1.55] text-success">
            <Check aria-hidden="true" className="mt-[3px] size-3.5 shrink-0" />
            {project.outcome}
          </p>
        ) : null}
        <ul className="mt-2.5 flex flex-wrap gap-[5px]" aria-label="Technologies">
          {project.techs.map((tech) => (
            <li
              key={tech}
              className={cn(
                "flex items-center gap-1 rounded-[6px] px-2 py-[3px] font-mono text-[11px]",
                tech === highlightTech
                  ? "bg-brand/20 text-brand-ink"
                  : "bg-subtle text-soft-foreground",
              )}
            >
              <TechIcon name={tech} className="size-3" />
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
