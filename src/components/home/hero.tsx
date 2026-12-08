import Link from "next/link";

import { Eyebrow } from "@/components/eyebrow";
import { StatCounter } from "@/components/home/stat-counter";
import { buttonVariants } from "@/components/ui/button";
import type { homeStats } from "@/content/stats";
import { site } from "@/lib/site";

// 3.5625rem = header sticky (h-14 + 1px de bordure) : le hero remplit exactement le premier écran.
export function Hero({ stats }: { stats: ReturnType<typeof homeStats> }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-3.5625rem)] flex-col justify-center py-10"
    >
      <Eyebrow>Software engineer · {site.city}</Eyebrow>
      <h1
        id="hero-title"
        className="mt-3.5 max-w-[45rem] text-4xl leading-[1.05] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.25rem]"
      >
        Je construis des produits web solides,{" "}
        <span className="text-brand">et je partage ce que j&apos;apprends.</span>
      </h1>
      <p className="mt-[18px] max-w-[37.5rem] text-[17px] leading-[1.65] text-muted-foreground">
        Du front au back, des librairies aux plugins Figma. Et très souvent dans un meetup, un
        hackathon ou une conférence tech.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="#competences" className={buttonVariants({ size: "lg" })}>
          Voir mes compétences
        </Link>
        <Link href="#communaute" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Mes événements
        </Link>
      </div>
      <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-xl border border-border md:grid-cols-4">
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
        <StatCounter
          value={stats.events}
          label={stats.since === null ? "événements" : `événements depuis ${stats.since}`}
          className="border-r border-border"
        />
        <StatCounter value={stats.talks} label="talks donnés" />
      </div>
    </section>
  );
}
