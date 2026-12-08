import { careerEntries } from "@/content/stats";

function year(value: string): string {
  return value.split("-")[0];
}

export function CareerList() {
  return (
    <ol className="divide-y border-y">
      {careerEntries().map((entry) => (
        <li
          key={`${entry.kind}-${entry.start}-${entry.organization}`}
          className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-6"
        >
          <p className="font-mono text-sm text-muted-foreground">
            {year(entry.start)} — {entry.end ? year(entry.end) : "auj."}
          </p>
          <p>
            <b>{entry.title}</b> · {entry.organization}
          </p>
          <p className="text-sm text-muted-foreground">
            {entry.kind === "experience" ? "Expérience" : "Formation"}
          </p>
        </li>
      ))}
    </ol>
  );
}
