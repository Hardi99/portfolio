import { careerEntries, type CareerEntry } from "@/content/stats";
import { cn } from "@/lib/utils";

function year(value: string): string {
  return value.split("-")[0];
}

// Une couleur par type, reprise du titre de section (qui sert de légende), sur le point et le
// libellé de chaque ligne.
// Le libellé texte reste affiché : la couleur n'est jamais la seule information.
const kinds: Record<
  CareerEntry["kind"],
  { label: string; badge: string; dot: string }
> = {
  experience: {
    label: "Expérience",
    badge: "career-experience",
    dot: "career-dot-experience",
  },
  education: {
    label: "Formation",
    badge: "career-formation",
    dot: "career-dot-formation",
  },
};

// `.tl` de la maquette : grille 120 px / 1fr / auto, 14 px, une bordure sous chaque ligne.
export function CareerList() {
  return (
    <ol className="mt-6 grid gap-0.5">
      {careerEntries().map((entry) => {
        const kind = kinds[entry.kind];
        return (
          <li
            key={`${entry.kind}-${entry.start}-${entry.organization}`}
            className="grid gap-1 border-b border-border py-3.5 text-[14px] text-muted-foreground sm:grid-cols-[120px_1fr_auto] sm:items-baseline sm:gap-4"
          >
            <span className="inline-flex items-center gap-2 pt-0.5 font-mono text-[12px] text-faint">
              <span
                aria-hidden="true"
                className={cn("size-1.5 shrink-0 rounded-full", kind.dot)}
              />
              {year(entry.start)} — {entry.end ? year(entry.end) : "auj."}
            </span>
            <span>
              <b className="font-medium text-foreground">{entry.title}</b> ·{" "}
              {entry.organization}
            </span>
            <span
              className={cn(
                "w-fit rounded-[6px] px-2 py-[3px] text-[11px] font-semibold",
                kind.badge,
              )}
            >
              {kind.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
