"use client";

import { useState } from "react";

import { eventsByMonth, type MonthCell } from "@/content/stats";
import type { TechEvent } from "@/content/types";
import { cn } from "@/lib/utils";

const monthName = new Intl.DateTimeFormat("fr-FR", { month: "long" });
const INITIALS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
// Les 4 niveaux de la maquette (#191D26, #2B2F6B, #4F55C9, #818CF8 en sombre).
const LEVEL_CLASS = [
  "bg-cal-0",
  "bg-cal-1",
  "bg-cal-2",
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

type Detail = { head: string; names: string[] };

function DetailText({ detail }: { detail: Detail | null }) {
  return detail === null ? (
    "Survole ou sélectionne un mois pour voir ses événements."
  ) : (
    <>
      <b className="font-medium text-foreground">{detail.head}</b>
      {detail.names.map((name) => ` · ${name}`).join("")}
    </>
  );
}

type Props = {
  events: TechEvent[];
  now: { year: number; month: number };
};

export function EngagementCalendar({ events, now }: Props) {
  const { years, cells } = eventsByMonth(events, now);
  // `detail` (focus ou clic) est annoncé ; `hover` n'agit que sur l'affichage.
  const [detail, setDetail] = useState<Detail | null>(null);
  const [hover, setHover] = useState<Detail | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const toDetail = (cell: MonthCell): Detail => ({
    head: monthLabel(cell),
    names: cell.events.map((e) => e.name),
  });
  const show = (cell: MonthCell) => setDetail(toDetail(cell));
  const select = (cell: MonthCell) => {
    setSelected(`${cell.year}-${cell.month}`);
    show(cell);
  };
  const visible = hover ?? detail;

  const total = events.length;

  // `.cal` de la maquette : carte, grille 44 px + 12 mois, légende puis détail.
  return (
    <div
      role="group"
      aria-label="Calendrier des événements"
      className="rounded-[12px] border border-border bg-card p-4 sm:p-5"
    >
      {/* La marge négative laisse la place au contour de focus sans décaler la grille. */}
      <div className="-m-1 overflow-x-auto p-1">
        {/* Mobile : 12 colonnes, l'année sur sa propre ligne, écart de 4 px (pas de 24 px
            minimum entre cases : exception d'espacement du critère 2.5.8). Dès `sm` : la grille de la maquette. */}
        <div className="grid grid-cols-12 items-center gap-1 sm:min-w-[404px] sm:grid-cols-[44px_repeat(12,minmax(24px,1fr))] sm:gap-1.5">
          <span aria-hidden="true" className="hidden sm:block" />
          {INITIALS.map((initial, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="text-center font-mono text-[10px] text-faint"
            >
              {initial}
            </span>
          ))}
          {years.map((year) => (
            <YearRow
              key={year}
              year={year}
              cells={cells.filter((c) => c.year === year)}
              selected={selected}
              onShow={show}
              onHover={setHover}
              toDetail={toDetail}
              onSelect={select}
            />
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-muted-foreground">
        <p>
          {total === 0 ? (
            "Aucun événement pour l'instant"
          ) : (
            <>
              <b className="text-foreground">
                {total} événement{total > 1 ? "s" : ""}
              </b>{" "}
              en {years.length} an{years.length > 1 ? "s" : ""}
            </>
          )}
        </p>
        <div aria-hidden="true" className="flex items-center gap-1">
          <span>moins</span>
          {LEVEL_CLASS.map((cls) => (
            <span key={cls} className={`inline-block h-2.5 w-3.5 rounded-[3px] ${cls}`} />
          ))}
          <span>plus</span>
        </div>
      </div>

      <div className="mt-3.5 min-h-11 border-t border-border pt-3.5 text-[13.5px] text-muted-foreground">
        {/* Affichage : suit aussi le survol. */}
        <p aria-hidden="true">
          <DetailText detail={visible} />
        </p>
        {/* Annonce : uniquement focus et clic. */}
        <p role="status" aria-live="polite" className="sr-only">
          <DetailText detail={detail} />
        </p>
      </div>
    </div>
  );
}

function YearRow({
  year,
  cells,
  selected,
  onShow,
  onHover,
  toDetail,
  onSelect,
}: {
  year: number;
  cells: MonthCell[];
  selected: string | null;
  onShow: (cell: MonthCell) => void;
  onHover: (detail: Detail | null) => void;
  toDetail: (cell: MonthCell) => Detail;
  onSelect: (cell: MonthCell) => void;
}) {
  return (
    <>
      <span className="col-span-full font-mono text-[11px] text-faint sm:col-span-1">{year}</span>
      {cells.map((cell) => {
        // Mobile : cases carrées qui se partagent la largeur (une hauteur minimale
        // imposait 38 px par mois et faisait déborder la grille). Dès `sm` : format de la maquette.
        const base = `flex aspect-square min-w-0 items-center justify-center sm:aspect-[1.6] sm:min-h-6 sm:min-w-6 rounded-[5px] font-mono text-[10px] font-medium ${LEVEL_CLASS[cell.level]} ${LEVEL_TEXT[cell.level]}`;
        if (cell.future && cell.events.length === 0) {
          return <span key={cell.month} aria-hidden="true" className={base} />;
        }
        const isSelected = selected === `${cell.year}-${cell.month}`;
        return (
          <button
            key={cell.month}
            type="button"
            aria-label={cellLabel(cell)}
            onMouseEnter={() => onHover(toDetail(cell))}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onShow(cell)}
            onClick={() => onSelect(cell)}
            className={cn(
              base,
              "outline-2 outline-offset-1 outline-transparent transition-transform duration-150 hover:scale-[1.08] motion-reduce:transition-none motion-reduce:hover:scale-100",
              "focus-visible:outline-ring",
              isSelected && "outline-foreground",
            )}
          >
            {/* Mobile : un point (indice non coloré, critère 1.4.11) ; dès `sm` : le nombre. */}
            {cell.events.length > 0 ? (
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current sm:hidden" />
            ) : null}
            <span aria-hidden="true" className="hidden sm:inline">
              {cell.events.length > 0 ? cell.events.length : ""}
            </span>
          </button>
        );
      })}
    </>
  );
}
