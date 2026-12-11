import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

import { EventGalleryStatic } from "@/components/events/event-gallery-static";
import { EventsExplorer } from "@/components/events/events-explorer";
import { EventYears } from "@/components/events/event-years";
import { events } from "@/content/events";
import { countByInvolvement, sortEventsByRecent } from "@/content/stats";
import { containerClass } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Événements",
  description: "Conférences, compétitions et soirées tech où Hardi Tabuna participe ou s'engage comme bénévole.",
};

export default function EventsPage() {
  const sorted = sortEventsByRecent(events);
  const counts = countByInvolvement(events);
  return (
    <div className={cn(containerClass, "pt-[72px] pb-6")}>
      <h1 className="text-[30px] leading-[1.15] font-semibold tracking-[-0.03em] text-foreground">Événements</h1>
      <h2 className="sr-only">Par année</h2>
      <div className="mt-[26px]">
        <EventYears events={events} />
      </div>
      <h2 className="sr-only">Tous les événements</h2>
      <div className="mt-[26px]">
        {/* Le filtre lit l'URL côté client. En attendant, la liste complète
            est rendue en HTML statique. */}
        <Suspense fallback={<EventGalleryStatic events={sorted} counts={counts} />}>
          <NuqsAdapter>
            <EventsExplorer events={sorted} counts={counts} />
          </NuqsAdapter>
        </Suspense>
      </div>
    </div>
  );
}
