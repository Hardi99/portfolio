import { badgeClass } from "@/components/events/event-card";
import { eventsByYear, MONTHS_SHORT, parseDay } from "@/content/stats";
import { involvementLabels, type TechEvent } from "@/content/types";
import { cn } from "@/lib/utils";

// Remplace le calendrier mensuel : une ligne par année qui a des événements, sans JavaScript.
export function EventYears({ events }: { events: TechEvent[] }) {
  const groups = eventsByYear(events);
  if (groups.length === 0) {
    return <p className="text-[13.5px] text-muted-foreground">Aucun événement pour l&apos;instant.</p>;
  }
  return (
    <ol
      aria-label="Événements par année"
      className="divide-y divide-border rounded-[12px] border border-border bg-card"
    >
      {groups.map(({ year, events: list }) => (
        <li
          key={year}
          className="grid gap-2.5 px-4 py-3.5 sm:grid-cols-[104px_minmax(0,1fr)] sm:items-baseline sm:gap-5 sm:px-5"
        >
          <p className="font-mono text-[13px] font-medium text-foreground">
            {year}
            <span className="ml-2 text-[11px] font-normal whitespace-nowrap text-faint sm:ml-0 sm:block">
              {list.length} événement{list.length > 1 ? "s" : ""}
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {list.map((event) => (
              <li key={event.slug} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px]">
                <span className="font-mono text-[11px] text-faint">
                  {MONTHS_SHORT[parseDay(event.date).month]}
                </span>
                <span className="font-medium text-foreground">{event.name}</span>
                <span
                  className={cn(
                    "rounded-[6px] px-1.5 py-[2px] text-[10.5px] font-semibold",
                    badgeClass[event.involvement],
                  )}
                >
                  {involvementLabels[event.involvement]}
                </span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
