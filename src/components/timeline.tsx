import { sortByMostRecent } from "@/content/timeline";
import type { TimelineEntry } from "@/content/types";

const monthFormatter = new Intl.DateTimeFormat("fr-FR", { month: "short", year: "numeric" });

function formatMonth(value: string): string {
  const [year, month] = value.split("-").map(Number);
  return monthFormatter.format(new Date(Date.UTC(year, month - 1, 1)));
}

export function Timeline({ title, entries }: { title: string; entries: TimelineEntry[] }) {
  return (
    <section aria-labelledby={`timeline-${title}`}>
      <h3 id={`timeline-${title}`} className="text-lg font-semibold">
        {title}
      </h3>
      <ol className="mt-6 border-l pl-6">
        {sortByMostRecent(entries).map((entry) => (
          <li key={`${entry.start}-${entry.organization}`} className="relative pb-8 last:pb-0">
            <span
              aria-hidden
              className="absolute top-1.5 -left-[1.8rem] size-2.5 rounded-full bg-foreground"
            />
            <p className="text-sm text-muted-foreground">
              {formatMonth(entry.start)} – {entry.end ? formatMonth(entry.end) : "aujourd'hui"}
            </p>
            <p className="mt-1 font-medium">{entry.title}</p>
            <p className="text-sm text-muted-foreground">
              {entry.organization}
              {entry.location && ` · ${entry.location}`}
            </p>
            <ul className="mt-2 list-disc pl-4 text-sm">
              {entry.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
