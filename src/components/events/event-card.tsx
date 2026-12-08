import Image from "next/image";

import { parseDay } from "@/content/stats";
import { involvementLabels, type Involvement, type TechEvent } from "@/content/types";
import { cn } from "@/lib/utils";

const badgeClass: Record<Involvement, string> = {
  speaker: "badge-speaker",
  hackathon: "badge-hackathon",
  bénévole: "badge-bénévole",
  participant: "badge-participant",
};

const months = [
  "JANVIER",
  "FÉVRIER",
  "MARS",
  "AVRIL",
  "MAI",
  "JUIN",
  "JUILLET",
  "AOÛT",
  "SEPTEMBRE",
  "OCTOBRE",
  "NOVEMBRE",
  "DÉCEMBRE",
];

function formatMonth(date: string): string {
  const { year, month } = parseDay(date);
  return `${months[month]} ${year}`;
}

export function EventCard({
  event,
  onOpenPhotos,
}: {
  event: TechEvent;
  onOpenPhotos?: () => void;
}) {
  const n = event.photos.length;
  return (
    <article
      className={cn(
        "group/event flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground",
        "transition-transform duration-300 motion-reduce:transition-none hover:-translate-y-[3px] motion-reduce:hover:translate-y-0",
      )}
    >
      {n > 0 ? (
        <button
          type="button"
          onClick={onOpenPhotos}
          aria-label={`Voir les ${n} photos de ${event.name}`}
          className="relative block aspect-[3/2] w-full overflow-hidden bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
        >
          <Image
            src={event.photos[0].src}
            alt={event.photos[0].alt}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 rounded-full bg-background/90 px-2.5 py-1 font-mono text-xs text-foreground"
          >
            {n} photo{n > 1 ? "s" : ""}
          </span>
        </button>
      ) : null}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="font-mono text-xs text-muted-foreground">
          {formatMonth(event.date)} · {event.city}
        </p>
        <h3 className="text-lg font-medium">{event.name}</h3>
        <p className="text-sm text-muted-foreground">{event.description}</p>
        <p className="flex flex-wrap items-center gap-2 text-sm">
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-medium",
              badgeClass[event.involvement],
            )}
          >
            {involvementLabels[event.involvement]}
          </span>
          {event.result ? <span className="text-muted-foreground">· {event.result}</span> : null}
        </p>
        {event.takeaway || event.link ? (
          <div className="mt-auto flex flex-col gap-1 border-l-2 border-brand/40 pl-3 pt-2 text-sm">
            {event.takeaway ? <p>{event.takeaway}</p> : null}
            {event.link ? (
              <a
                href={event.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-brand underline underline-offset-4"
              >
                {event.link.label}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
