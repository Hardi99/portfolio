import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

import { Eyebrow } from "@/components/eyebrow";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { allTechs, projects } from "@/content/projects";
import { containerClass } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Sites web, plateformes clients et plugin Figma de Hardi Tabuna, filtrables par technologie.",
};

export default function ProjectsPage() {
  return (
    <div className={cn(containerClass, "pt-[72px] pb-6")}>
      <Eyebrow>Réalisations</Eyebrow>
      <h1 className="mt-2.5 text-[30px] leading-[1.15] font-semibold tracking-[-0.03em] text-foreground">Projets</h1>
      <p className="mt-2.5 max-w-[600px] text-[15px] leading-[1.7] text-muted-foreground">
        Filtre par type de projet ou par technologie.
      </p>
      <h2 className="sr-only">Liste des projets</h2>
      <div className="mt-7">
        {/* Les filtres lisent l'URL côté client. En attendant, la liste complète
            est rendue en HTML statique (lisible par les moteurs de recherche). */}
        <Suspense fallback={<StaticProjectList />}>
          <NuqsAdapter>
            <ProjectExplorer projects={projects} techs={allTechs} />
          </NuqsAdapter>
        </Suspense>
      </div>
    </div>
  );
}

function StaticProjectList() {
  return (
    <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
