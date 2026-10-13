import Link from "next/link";

import { ContactForm } from "@/components/contact-form";
import { ProjectCard } from "@/components/projects/project-card";
import { Timeline } from "@/components/timeline";
import { buttonVariants } from "@/components/ui/button";
import { events } from "@/content/events";
import { featuredProjects } from "@/content/projects";
import { education, experience } from "@/content/timeline";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-24 px-4 py-16 sm:py-24">
      {/* Hero : l'effet machine à écrire (Typed.js) viendra sur le rôle. */}
      <section aria-labelledby="hero-title">
        <p className="text-muted-foreground">Bonjour, je suis</p>
        <h1 id="hero-title" className="mt-2 text-4xl font-semibold tracking-tight sm:text-6xl">
          {site.name}
        </h1>
        <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">{site.role}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projets" className={buttonVariants({ size: "lg" })}>
            Voir mes projets
          </Link>
          <Link href="/#contact" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Me contacter
          </Link>
        </div>
      </section>

      <section id="projets" aria-labelledby="projets-title" className="scroll-mt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 id="projets-title" className="text-2xl font-semibold tracking-tight">
            Projets
          </h2>
          <Link href="/projets" className="text-sm text-muted-foreground hover:text-foreground">
            Tous les projets →
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section id="parcours" aria-labelledby="parcours-title" className="scroll-mt-20">
        <h2 id="parcours-title" className="text-2xl font-semibold tracking-tight">
          Parcours
        </h2>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <Timeline title="Expériences" entries={experience} />
          <Timeline title="Formation" entries={education} />
        </div>
      </section>

      {/* Galerie photo + lightbox à venir (US-04). */}
      <section id="engagement" aria-labelledby="engagement-title" className="scroll-mt-20">
        <h2 id="engagement-title" className="text-2xl font-semibold tracking-tight">
          Engagement
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Meetups, hackathons et conférences auxquels j&apos;ai participé.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {events.map((event) => (
            <li key={`${event.date}-${event.name}`} className="rounded-xl border p-4">
              <p className="font-medium">{event.name}</p>
              <p className="text-sm text-muted-foreground">
                {event.date} · {event.role}
                {event.location && ` · ${event.location}`}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="grid scroll-mt-20 gap-10 md:grid-cols-[1fr_1.6fr]"
      >
        <div>
          <h2 id="contact-title" className="text-2xl font-semibold tracking-tight">
            Contact
          </h2>
          <p className="mt-3 text-muted-foreground">
            Une opportunité, une question ? Laisse-moi un message, je réponds rapidement.
          </p>
          <ul className="mt-6 flex flex-col gap-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} className="underline underline-offset-4">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
