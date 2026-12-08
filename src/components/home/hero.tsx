import Link from "next/link";

import { StatCounter } from "@/components/home/stat-counter";
import { buttonVariants } from "@/components/ui/button";
import type { homeStats } from "@/content/stats";
import { site } from "@/lib/site";

export function Hero({ stats }: { stats: ReturnType<typeof homeStats> }) {
  return (
    <section aria-labelledby="hero-title">
      <p className="font-mono text-sm text-muted-foreground">
        Software engineer · {site.city}
      </p>
      <h1
        id="hero-title"
        className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl"
      >
        Je construis des produits web solides,{" "}
        <span className="text-brand">et je partage ce que j&apos;apprends.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        Du front au back, des librairies aux plugins Figma. Et très souvent dans un meetup, un
        hackathon ou une conférence tech.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="#competences" className={buttonVariants({ size: "lg" })}>
          Voir mes compétences
        </Link>
        <Link href="#communaute" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Mes événements
        </Link>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-6 border-t pt-8 md:grid-cols-4">
        <StatCounter value={stats.projects} label="projets livrés" />
        <StatCounter value={stats.skills} label="compétences prouvées" />
        <StatCounter
          value={stats.events}
          label={stats.since === null ? "événements" : `événements depuis ${stats.since}`}
        />
        <StatCounter value={stats.talks} label="talks donnés" />
      </div>
    </section>
  );
}
