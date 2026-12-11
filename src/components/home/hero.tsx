import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { btnPrimaryClass, btnSecondaryClass } from "@/components/ui/styles";
import type { homeStats } from "@/content/stats";
import { projectTypeLabels, type Project } from "@/content/types";
import { site } from "@/lib/site";

// 3.5625rem = header sticky (h-14 + 1px de bordure) : le hero remplit exactement le premier écran.
export function Hero({
  stats,
  featured,
}: {
  stats: ReturnType<typeof homeStats>;
  /** Projet montré à droite du texte, dès `lg`. */
  featured?: Project;
}) {
  const facts = [
    { value: stats.projects, label: "projets livrés" },
    { value: stats.skills, label: "compétences prouvées" },
    {
      value: stats.events,
      label: stats.since === null ? "événements" : `événements depuis ${stats.since}`,
    },
    // Sans talk, pas de « 0 talks donnés ».
    ...(stats.talks > 0 ? [{ value: stats.talks, label: "talks donnés" }] : []),
  ];
  return (
    <section
      aria-labelledby="hero-title"
      className="grid min-h-[calc(100svh-3.5625rem)] items-center gap-12 pt-20 pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)]"
    >
      <div>
        {site.availability ? (
          // Point vert fixe (sans animation) : l'information se lit sans dépendre du mouvement.
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[13px] font-medium text-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-success" />
            {site.availability}
          </p>
        ) : null}
        <p className="mt-[18px] font-mono text-[15px] leading-[1.65] font-medium tracking-[0.12em] whitespace-nowrap text-brand uppercase sm:text-[17px]">
          Software engineer · {site.city}
        </p>
        <h1
          id="hero-title"
          className="mt-3.5 text-[36px] leading-[1.05] font-semibold tracking-[-0.04em] text-foreground sm:text-[44px] xl:text-[52px]"
        >
          {/* Deux blocs : la partie colorée commence toujours en début de ligne. Seule la première
              phrase est équilibrée (pas de « solides, » seul en tablette) ; la seconde remplit
              chaque ligne au maximum. */}
          <span className="block text-balance">Je construis des produits web solides,</span>{" "}
          <span className="block text-brand">je partage ce que j&apos;apprends.</span>
        </h1>
        <p className="mt-[18px] max-w-[560px] text-[17px] leading-[1.65] text-muted-foreground">
          Développeur full-stack, de l&apos;interface à la base de données : plateformes clients,
          applications Next.js et un plugin Figma publié. Et souvent bénévole dans les conférences
          tech.
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <Link href="#projets" className={btnPrimaryClass}>
            Voir mes projets
          </Link>
          <a href={site.cvUrl} download="CV_Hardi_Tabuna.pdf" className={btnSecondaryClass}>
            <Download aria-hidden="true" className="size-4" />
            Télécharger mon CV
          </a>
          <Link href="#communaute" className={btnSecondaryClass}>
            Mes événements
          </Link>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-1.5 text-[13.5px] text-muted-foreground">
          {facts.map((fact) => (
            <li key={fact.label}>
              <b className="font-mono text-[15px] font-semibold text-foreground">{fact.value}</b>{" "}
              {fact.label}
            </li>
          ))}
        </ul>
      </div>

      {featured?.image ? (
        // Masqué sous `lg` : l'image, chargée en différé, n'est alors jamais téléchargée sur mobile.
        <Link
          href={`/projets/${featured.slug}`}
          className="group/hero hidden overflow-hidden rounded-[14px] border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:block"
        >
          <div className="aspect-video overflow-hidden border-b border-border">
            <Image
              src={featured.image}
              alt={`Page d'accueil de ${featured.title}`}
              width={1280}
              height={720}
              sizes="(min-width: 1200px) 520px, 45vw"
              className="size-full object-cover object-top transition-transform duration-300 group-hover/hero:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/hero:scale-100"
            />
          </div>
          <p className="flex items-center justify-between gap-3 px-4 py-3 text-[14px]">
            <span>
              <span className="font-semibold text-foreground">{featured.title}</span>
              <span className="text-muted-foreground"> · {projectTypeLabels[featured.type]}</span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 text-muted-foreground group-hover/hero:text-brand"
            />
          </p>
        </Link>
      ) : null}
    </section>
  );
}
