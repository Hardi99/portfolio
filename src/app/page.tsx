import Link from "next/link";

import { CareerList } from "@/components/career-list";
import { ContactSection } from "@/components/contact-section";
import { Eyebrow } from "@/components/eyebrow";
import { EngagementCalendar } from "@/components/events/engagement-calendar";
import { EventGalleryLocal } from "@/components/events/event-gallery";
import { Hero } from "@/components/home/hero";
import { Reveal } from "@/components/motion/reveal";
import { SkillExplorer } from "@/components/skills/skill-explorer";
import { events } from "@/content/events";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import {
  countByInvolvement,
  homeEvents,
  homeStats,
  skillGroups,
} from "@/content/stats";
import { getNow } from "@/lib/now";

const sectionClass = "scroll-mt-20 py-16 md:py-20";
const h2Class =
  "mt-2.5 text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-[1.875rem]";
const linkClass =
  "inline-flex min-h-11 items-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline";

export default async function Home() {
  const now = await getNow();
  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">
      <Hero stats={homeStats(projects, events, skills)} />

      <section id="competences" aria-labelledby="competences-title" className={sectionClass}>
        <Reveal>
          <Eyebrow>01 · Compétences</Eyebrow>
          <h2 id="competences-title" className={h2Class}>
            Ce que je sais faire, preuves à l&apos;appui.
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Pas de barres de niveau : clique sur une compétence pour voir les projets où je l&apos;ai
            utilisée.
          </p>
          <div className="mt-8">
            <SkillExplorer groups={skillGroups(skills, projects)} projects={projects} />
          </div>
          <Link href="/projets" className={`${linkClass} mt-6`}>
            Tous les projets →
          </Link>
        </Reveal>
      </section>

      <section id="communaute" aria-labelledby="communaute-title" className={sectionClass}>
        <Reveal>
          <Eyebrow>02 · Communauté</Eyebrow>
          <h2 id="communaute-title" className={h2Class}>
            Là où la tech se passe, j&apos;y suis.
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Meetups, conférences, hackathons : j&apos;y vais pour apprendre, aider et parfois
            prendre la parole.
          </p>
          <div className="mt-8">
            <EngagementCalendar events={events} now={now} />
          </div>
          <div className="mt-10">
            <EventGalleryLocal events={homeEvents(events)} counts={countByInvolvement(events)} />
          </div>
          <Link href="/evenements" className={`${linkClass} mt-6`}>
            Tous les événements ({events.length}) →
          </Link>
        </Reveal>
      </section>

      <section id="parcours" aria-labelledby="parcours-title" className={sectionClass}>
        <Reveal>
          <Eyebrow>03 · Parcours</Eyebrow>
          <h2 id="parcours-title" className={h2Class}>
            Formation et expérience.
          </h2>
          <div className="mt-8">
            <CareerList />
          </div>
        </Reveal>
      </section>

      <section id="contact" aria-labelledby="contact-title" className={sectionClass}>
        <Reveal>
          <ContactSection />
        </Reveal>
      </section>
    </div>
  );
}
