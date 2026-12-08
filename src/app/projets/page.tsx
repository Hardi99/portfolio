import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { allTechs, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Sites web, librairies, plugins Figma et projets data, filtrables par technologie.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-8 md:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-brand">Réalisations</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Projets</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Filtre par type de projet ou par technologie.
      </p>
      <div className="mt-10">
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
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
