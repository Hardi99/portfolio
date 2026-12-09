import Link from "next/link";

import { CareerList } from "@/components/career-list";
import { ContactSection } from "@/components/contact-section";
import { Eyebrow } from "@/components/eyebrow";
import { EngagementCalendar } from "@/components/events/engagement-calendar";
import { EventGalleryLocal } from "@/components/events/event-gallery";
import { Hero } from "@/components/home/hero";
import { Reveal } from "@/components/motion/reveal";
import { SkillExplorer } from "@/components/skills/skill-explorer";
import {
  btnSecondaryClass,
  containerClass,
  h2Class,
  leadClass,
  sectionClass,
} from "@/components/ui/styles";
import { events } from "@/content/events";
import { featuredProjects, projects } from "@/content/projects";
import { skills } from "@/content/skills";
import {
  countByInvolvement,
  homeStats,
  skillGroups,
} from "@/content/stats";
import { getNow } from "@/lib/now";

export default async function Home() {
  const now = await getNow();
  return (
    <div className={containerClass}>
      <Hero stats={homeStats(projects, events, skills)} />

      <section id="competences" aria-labelledby="competences-title" className={sectionClass}>
        <Reveal>
          <Eyebrow>01 · Compétences</Eyebrow>
          <h2 id="competences-title" className={h2Class}>
            Ce que je sais faire, preuves à l&apos;appui.
          </h2>
          <p className={leadClass}>
            Pas de barres de niveau : clique sur une compétence pour voir les projets où je l&apos;ai
            utilisée.
          </p>
          <SkillExplorer
            groups={skillGroups(skills, projects)}
            projects={featuredProjects.slice(0, 4)}
          />
          <p className="mt-4">
            <Link href="/projets" className={btnSecondaryClass}>
              Tous les projets →
            </Link>
          </p>
        </Reveal>
      </section>

      <section id="communaute" aria-labelledby="communaute-title" className={sectionClass}>
        <Reveal>
          <Eyebrow>02 · Communauté</Eyebrow>
          <h2 id="communaute-title" className={h2Class}>
            Là où la tech se passe, j&apos;y suis.
          </h2>
          <p className={leadClass}>
            Conférences, compétitions, soirées tech : j&apos;y vais pour apprendre, et j&apos;y donne
            souvent un coup de main comme bénévole.
          </p>
          <div className="mt-[26px]">
            <EngagementCalendar events={events} now={now} />
          </div>
          <div className="mt-[26px]">
            <EventGalleryLocal events={events} counts={countByInvolvement(events)} limit={6} />
          </div>
          <p className="mt-4">
            <Link href="/evenements" className={btnSecondaryClass}>
              Tous les événements ({events.length}) →
            </Link>
          </p>
        </Reveal>
      </section>

      <section id="parcours" aria-labelledby="parcours-title" className={sectionClass}>
        <Reveal>
          <Eyebrow>03 · Parcours</Eyebrow>
          <h2 id="parcours-title" className={h2Class}>
            Formation et expérience.
          </h2>
          <CareerList />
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
