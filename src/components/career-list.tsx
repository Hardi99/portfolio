import Image from "next/image";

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
          <div>
            <b className="font-medium text-foreground">{entry.title}</b> · {entry.organization}
            {(entry.image || entry.link) && (
              <div className="mt-3 flex items-center gap-3.5">
                {entry.image && (
                  <Image
                    src={entry.image.src}
                    alt={entry.image.alt}
                    width={96}
                    height={96}
                    className="size-24 shrink-0 rounded-[10px] border border-border object-cover"
                  />
                )}
                {entry.link && (
                  <a
                    href={entry.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-6 items-center gap-1.5 text-[13px] font-medium text-brand underline-offset-4 hover:underline focus-visible:underline"
                  >
                    <span aria-hidden="true">▶</span>
                    {entry.link.label}
                    <span className="sr-only"> (s&apos;ouvre dans un nouvel onglet)</span>
                  </a>
                )}
              </div>
            )}
          </div>
          <span className="text-[12px] text-faint">
            {entry.kind === "experience" ? "Expérience" : "Formation"}
          </span>
        </li>
      ))}
    </ol>
  );
}
