import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { TechIcon } from "@/components/tech-icon";
import { Badge } from "@/components/ui/badge";
import { getProject, projects } from "@/content/projects";
import { projectTypeLabels, type ProjectLinks } from "@/content/types";
import { containerClass } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

const linkLabels: Record<keyof ProjectLinks, string> = {
  demo: "Voir la démo",
  repo: "Code source",
  npm: "Page npm",
  figma: "Figma Community",
};

export default function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  return (
    <article className={cn(containerClass, "max-w-[920px] pt-[72px] pb-6")}>
      <Link
        href="/projets"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Tous les projets
      </Link>

      {/* Le slug vient de l'URL : on le lit dans <Suspense> pour que le reste de
          la page (partagé par tous les projets) s'affiche immédiatement. */}
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectDetails params={params} />
      </Suspense>
    </article>
  );
}

async function ProjectDetails({ params }: Pick<PageProps<"/projets/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/projects/${slug}.mdx`);
  const links = Object.entries(project.links) as [keyof ProjectLinks, string][];

  return (
    <>
      <header className="mt-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="secondary">{projectTypeLabels[project.type]}</Badge>
          <span className="font-mono text-xs">{project.year}</span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">{project.summary}</p>
        {project.outcome ? (
          <p className="mt-2 flex gap-2 text-base font-medium text-success">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
            {project.outcome}
          </p>
        ) : null}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.techs.map((tech) => (
            <li key={tech}>
              <Badge variant="outline">
                <TechIcon name={tech} className="size-3" />
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
        {links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-4 text-sm">
            {links.map(([kind, href]) => (
              <li key={kind}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 font-medium text-brand underline underline-offset-4 hover:text-foreground"
                >
                  {linkLabels[kind]}
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {project.image ? (
        <Image
          src={project.image}
          alt={`Page d'accueil de ${project.title}`}
          width={1280}
          height={800}
          sizes="(min-width: 920px) 848px, 100vw"
          className="mt-8 w-full rounded-[12px] border border-border"
        />
      ) : null}

      <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-a:text-brand">
        <Content />
      </div>
    </>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-hidden className="mt-6 animate-pulse space-y-4">
      <div className="h-5 w-24 rounded bg-muted" />
      <div className="h-9 w-2/3 rounded bg-muted" />
      <div className="h-5 w-full rounded bg-muted" />
    </div>
  );
}
