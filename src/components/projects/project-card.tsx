import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { projectTypeLabels, type Project } from "@/content/types";
import { cn } from "@/lib/utils";

export type ProjectCardState = "default" | "match" | "dim";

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
        "group/project relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground",
        "transition-[transform,opacity] duration-300 motion-reduce:transition-none hover:-translate-y-[3px] motion-reduce:hover:translate-y-0",
        state === "dim" && "opacity-25",
        state === "match" && "ring-2 ring-brand/40",
      )}
    >
      <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-muted to-border">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : null}
        <Badge variant="secondary" className="absolute left-3 top-3">
          {projectTypeLabels[project.type]}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-medium">
          {/* Le lien couvre toute la carte via le pseudo-élément. */}
          <Link href={`/projets/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">{project.summary}</p>
        {project.outcome ? (
          <p className="text-sm text-success">✓ {project.outcome}</p>
        ) : null}
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Technologies">
          {project.techs.map((tech) => (
            <li key={tech}>
              <Badge variant="outline" className={cn(tech === highlightTech && "bg-brand/20")}>
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
