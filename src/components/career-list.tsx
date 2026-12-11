import { careerEntries, type CareerEntry } from "@/content/stats";
import { cn } from "@/lib/utils";

function year(value: string): string {
  return value.split("-")[0];
}

// Un badge coloré par type ; son libellé reste lisible sans la couleur.
const kinds: Record<CareerEntry["kind"], { label: string; badge: string }> = {
  experience: {
    label: "Expérience",
    badge: "career-experience",
  },
  education: {
    label: "Formation",
    badge: "career-formation",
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
            <span className="pt-0.5 font-mono text-[12px] text-faint">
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
