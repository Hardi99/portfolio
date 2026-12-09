import { ArrowUpRight, Play } from "lucide-react";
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

// Mois abrégés comme dans la maquette (« OCT 2026 », « SEPT 2025 »).
const months = [
  "JANV",
  "FÉV",
  "MARS",
  "AVR",
  "MAI",
  "JUIN",
  "JUIL",
  "AOÛT",
  "SEPT",
  "OCT",
  "NOV",
  "DÉC",
];

function formatMonth(date: string): string {
  const { year, month } = parseDay(date);
  return `${months[month]} ${year}`;
}

// `.ev` de la maquette. Seuls transform et opacity sont animés.
export function EventCard({
  event,
  onOpenPhotos,
}: {
  event: TechEvent;
  onOpenPhotos?: () => void;
}) {
  const n = event.photos.length;
  const hasVideo = event.video !== undefined;
  // Compte affiché sur la vignette et lu par le bouton : « 1 photo · 1 vidéo ».
  const mediaLabel = [
    n > 0 ? `${n} photo${n > 1 ? "s" : ""}` : null,
    hasVideo ? "1 vidéo" : null,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <article
      className={cn(
        "group/event h-full overflow-hidden rounded-[12px] border border-border bg-card text-card-foreground hover:border-border-strong",
        "transition-transform duration-300 hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
      )}
    >
      {n > 0 ? (
        <button
          type="button"
          onClick={onOpenPhotos}
          aria-label={`Voir ${mediaLabel} de ${event.name}`}
          className="relative block h-[120px] w-full cursor-zoom-in overflow-hidden bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
        >
          <Image
            src={event.photos[0].src}
            alt={event.photos[0].alt}
            fill
            sizes="(min-width: 768px) 273px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-[50%_25%] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/event:scale-105 motion-reduce:transition-none motion-reduce:group-hover/event:scale-100"
          />
          <span
            aria-hidden="true"
            className="absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-[6px] bg-scrim/40 px-[7px] py-[3px] font-mono text-[10px] font-medium text-on-scrim"
          >
            {hasVideo ? <Play className="size-2.5 fill-current" /> : null}
            {mediaLabel}
          </span>
        </button>
      ) : null}
      <div className="p-3.5">
        <p className="mt-[5px] flex justify-between gap-2 font-mono text-[11px] text-faint">
          <span>{formatMonth(event.date)}</span>
          <span>{event.city}</span>
        </p>
        <h3 className="mt-1.5 text-[15px] font-semibold text-foreground">{event.name}</h3>
        <p className="mt-[5px] text-[13px] leading-[1.55] text-muted-foreground">
          {event.description}
        </p>
        <span
          className={cn(
            "mt-2.5 inline-block rounded-[6px] px-2 py-[3px] text-[11px] font-semibold",
            badgeClass[event.involvement],
          )}
        >
          {involvementLabels[event.involvement]}
          {event.result ? ` · ${event.result}` : null}
        </span>
        {/* `.learn` : dans la maquette, `.ev p` l'emporte (13 px / 1,55, 5 px au-dessus). */}
        {event.takeaway || event.link ? (
          <div className="mt-[5px] border-l-2 border-border pl-2.5 text-[13px] leading-[1.55] text-soft-foreground">
            {event.takeaway ? <p>{event.takeaway}</p> : null}
            {event.link ? (
              <a
                href={event.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                {event.link.label}
                <ArrowUpRight aria-hidden="true" className="ml-0.5 inline size-3.5 align-[-2px]" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
