import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

import { EventCard } from "@/components/events/event-card";
import { EngagementCalendar } from "@/components/events/engagement-calendar";
import { EventsExplorer } from "@/components/events/events-explorer";
import { events } from "@/content/events";
import { countByInvolvement, sortEventsByRecent } from "@/content/stats";
import { getNow } from "@/lib/now";

export const metadata: Metadata = {
  title: "Événements",
  description: "Meetups, conférences, hackathons et bénévolat auxquels Hardi participe.",
};

// La page reste statique uniquement parce que getNow utilise "use cache".
export default async function EventsPage() {
  const sorted = sortEventsByRecent(events);
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-8">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Événements</h1>
      <div className="mt-10">
        <EngagementCalendar events={events} now={await getNow()} />
      </div>
      <div className="mt-12">
        {/* Le filtre lit l'URL côté client. En attendant, la liste complète
            est rendue en HTML statique. */}
        <Suspense fallback={<StaticEventList events={sorted} />}>
          <NuqsAdapter>
            <EventsExplorer events={sorted} counts={countByInvolvement(events)} />
          </NuqsAdapter>
        </Suspense>
      </div>
    </div>
  );
}

function StaticEventList({ events: list }: { events: typeof events }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {list.map((event) => (
        <li key={event.slug}>
          <EventCard event={event} />
        </li>
      ))}
    </ul>
  );
}
