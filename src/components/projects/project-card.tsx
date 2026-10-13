import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projectTypeLabels, type Project } from "@/content/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="relative h-full transition-colors hover:ring-foreground/25">
      <CardHeader>
        <Badge variant="secondary">{projectTypeLabels[project.type]}</Badge>
        <CardTitle className="mt-2 text-lg">
          {/* Le lien couvre toute la carte via le pseudo-élément. */}
          <Link href={`/projets/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </CardTitle>
        <CardDescription>{project.summary}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.techs.map((tech) => (
            <li key={tech}>
              <Badge variant="outline">{tech}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
