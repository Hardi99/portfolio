import { careerEntries } from "@/content/stats";

function year(value: string): string {
  return value.split("-")[0];
}

// `.tl` de la maquette : grille 120 px / 1fr / auto, 14 px, une bordure sous chaque ligne.
export function CareerList() {
  return (
    <ol className="mt-6 grid gap-0.5">
      {careerEntries().map((entry) => (
        <li
          key={`${entry.kind}-${entry.start}-${entry.organization}`}
          className="grid gap-1 border-b border-border py-3.5 text-[14px] text-muted-foreground sm:grid-cols-[120px_1fr_auto] sm:gap-4"
        >
          <span className="pt-0.5 font-mono text-[12px] text-faint">
            {year(entry.start)} — {entry.end ? year(entry.end) : "auj."}
          </span>
          <span>
            <b className="font-medium text-foreground">{entry.title}</b> · {entry.organization}
          </span>
          <span className="text-[12px] text-faint">
            {entry.kind === "experience" ? "Expérience" : "Formation"}
          </span>
        </li>
      ))}
    </ol>
  );
}
