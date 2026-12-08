"use client";

import { useState } from "react";

import { eventsByMonth, type MonthCell } from "@/content/stats";
import type { TechEvent } from "@/content/types";

const monthName = new Intl.DateTimeFormat("fr-FR", { month: "long" });
const INITIALS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const LEVEL_CLASS = [
  "bg-muted",
  "bg-brand/30",
  "bg-brand/60",
  "bg-brand",
] as const;
// Texte du compteur : contraste >= 4,5:1 sur chaque niveau, en clair comme en sombre.
const LEVEL_TEXT = [
  "text-foreground",
  "text-foreground",
  "text-foreground",
  "text-background",
] as const;

const monthLabel = (cell: MonthCell) =>
  `${monthName.format(new Date(cell.year, cell.month, 1))} ${cell.year}`;

function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} et ${names[names.length - 1]}`;
}

function cellLabel(cell: MonthCell) {
  const n = cell.events.length;
  const head = monthLabel(cell);
  if (n === 0) return `${head} : aucun événement`;
  const names = cell.events.map((e) => e.name);
  return `${head} : ${n} événement${n > 1 ? "s" : ""}, ${joinNames(names)}`;
}

type Props = {
  events: TechEvent[];
  now: { year: number; month: number };
};

export function EngagementCalendar({ events, now }: Props) {
  const { years, cells } = eventsByMonth(events, now);
  const [detail, setDetail] = useState<string | null>(null);

  const show = (cell: MonthCell) =>
    setDetail(
      [monthLabel(cell), ...cell.events.map((e) => e.name)].join(" · "),
    );

  const total = events.length;

  return (
    <div
      role="group"
      aria-label="Calendrier des événements"
      className="space-y-4"
    >
      <div className="overflow-x-auto p-1">
        <div className="grid min-w-[23.5rem] grid-cols-[2.5rem_repeat(12,minmax(1.5rem,1fr))] gap-1">
          <span aria-hidden="true" />
          {INITIALS.map((initial, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="text-center font-mono text-xs text-muted-foreground"
            >
              {initial}
            </span>
          ))}
          {years.map((year) => (
            <YearRow
              key={year}
              year={year}
              cells={cells.filter((c) => c.year === year)}
              onShow={show}
            />
          ))}
        </div>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="min-h-6 text-sm text-foreground"
      >
        {detail ?? "Survole ou sélectionne un mois pour voir ses événements."}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <div aria-hidden="true" className="flex items-center gap-1">
          <span>moins</span>
          {LEVEL_CLASS.map((cls) => (
            <span key={cls} className={`size-3 rounded-sm ${cls}`} />
          ))}
          <span>plus</span>
        </div>
        <p>
          {total === 0
            ? "Aucun événement pour l'instant"
            : `${total} événement${total > 1 ? "s" : ""} en ${years.length} an${years.length > 1 ? "s" : ""}`}
        </p>
      </div>
    </div>
  );
}

function YearRow({
  year,
  cells,
  onShow,
}: {
  year: number;
  cells: MonthCell[];
  onShow: (cell: MonthCell) => void;
}) {
  return (
    <>
      <span className="self-center font-mono text-xs text-muted-foreground">
        {year}
      </span>
      {cells.map((cell) => {
        const base = `flex aspect-square min-h-6 min-w-6 items-center justify-center rounded-sm text-xs ${LEVEL_CLASS[cell.level]} ${LEVEL_TEXT[cell.level]}`;
        if (cell.future && cell.events.length === 0) {
          return <span key={cell.month} aria-hidden="true" className={base} />;
        }
        return (
          <button
            key={cell.month}
            type="button"
            aria-label={cellLabel(cell)}
            onMouseEnter={() => onShow(cell)}
            onFocus={() => onShow(cell)}
            onClick={() => onShow(cell)}
            className={`${base} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
          >
            <span aria-hidden="true" className="hidden sm:inline">
              {cell.events.length > 0 ? cell.events.length : ""}
            </span>
          </button>
        );
      })}
    </>
  );
}
