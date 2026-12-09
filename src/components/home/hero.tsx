import Link from "next/link";

import { StatCounter } from "@/components/home/stat-counter";
import { btnPrimaryClass, btnSecondaryClass } from "@/components/ui/styles";
import type { homeStats } from "@/content/stats";
import { site } from "@/lib/site";

// 3.5625rem = header sticky (h-14 + 1px de bordure) : le hero remplit exactement le premier écran.
// Dans la maquette, le surtitre du hero est aussi visé par `.hero p` : 17 px / 1,65 et 18 px au-dessus.
export function Hero({ stats }: { stats: ReturnType<typeof homeStats> }) {
  const hasTalks = stats.talks > 0;
  const eventsLabel = stats.since === null ? "événements" : `événements depuis ${stats.since}`;
  return (
    <section
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-3.5625rem)] flex-col justify-center pt-20 pb-10"
    >
      {site.availability ? (
        // Point vert fixe (sans animation) : l'information se lit sans dépendre du mouvement.
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[13px] font-medium text-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-success" />
          {site.availability}
        </p>
      ) : null}
      <p className="mt-[18px] max-w-[600px] font-mono text-[17px] leading-[1.65] font-medium tracking-[0.12em] text-brand uppercase">
        Software engineer · {site.city}
      </p>
      <h1
        id="hero-title"
        className="mt-3.5 max-w-[880px] text-[36px] leading-[1.05] font-semibold tracking-[-0.04em] text-foreground sm:text-[44px] md:text-[52px]"
      >
        Je construis des produits web solides,{" "}
        <span className="text-brand">et je partage ce que j&apos;apprends.</span>
      </h1>
      <p className="mt-[18px] max-w-[600px] text-[17px] leading-[1.65] text-muted-foreground">
        Développeur full-stack, de l&apos;interface à la base de données : plateformes clients,
        applications Next.js et un plugin Figma publié. Et souvent bénévole dans les conférences
        tech.
      </p>
      <div className="mt-7 flex flex-wrap gap-2.5">
        <Link href="#competences" className={btnPrimaryClass}>
          Voir mes compétences
        </Link>
        <Link href="#communaute" className={btnSecondaryClass}>
          Mes événements
        </Link>
      </div>
      {hasTalks ? (
        <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-[12px] border border-border md:grid-cols-4">
          <StatCounter
            value={stats.projects}
            label="projets livrés"
            className="border-r border-b border-border md:border-b-0"
          />
          <StatCounter
            value={stats.skills}
            label="compétences prouvées"
            className="border-b border-border md:border-r md:border-b-0"
          />
          <StatCounter value={stats.events} label={eventsLabel} className="border-r border-border" />
          <StatCounter value={stats.talks} label="talks donnés" />
        </div>
      ) : (
        // Sans talk, le compteur « 0 talks donnés » est masqué : trois colonnes à toutes les tailles.
        <div className="mt-12 grid grid-cols-3 overflow-hidden rounded-[12px] border border-border">
          <StatCounter value={stats.projects} label="projets livrés" className="border-r border-border" />
          <StatCounter
            value={stats.skills}
            label="compétences prouvées"
            className="border-r border-border"
          />
          <StatCounter value={stats.events} label={eventsLabel} />
        </div>
      )}
    </section>
  );
}
