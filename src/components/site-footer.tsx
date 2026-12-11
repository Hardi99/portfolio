import { Download } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { containerClass } from "@/components/ui/styles";
import { getNow } from "@/lib/now";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Comme dans la maquette, le pied de page est dans le conteneur : la bordure
// s'arrête aux marges du contenu. Spec 3.6 : « © année · nom · Next.js · Vercel ».
// L'année vient de getNow (mis en cache) : pas de `new Date()` dans un Server Component.
// Cible de 44 px de haut pour le doigt, sans grossir le texte.
const linkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-[6px] px-2 text-foreground hover:text-brand";

export async function SiteFooter() {
  const { year } = await getNow();
  return (
    <footer className={cn(containerClass, "mt-[60px]")}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-[22px] pb-[30px] text-[12.5px] text-muted-foreground">
        <p>
          © {year} {site.name} · Next.js · Vercel
        </p>
        <ul className="flex flex-wrap items-center gap-1" aria-label="Réseaux et CV">
          <li>
            <a href={site.cvUrl} download="CV_Hardi_Tabuna.pdf" className={linkClass}>
              <Download aria-hidden="true" className="size-4" />
              CV (PDF)
            </a>
          </li>
          <li>
            <a href={site.links.github} className={linkClass}>
              <GithubIcon aria-hidden="true" className="size-4" />
              GitHub
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} className={linkClass}>
              <LinkedinIcon aria-hidden="true" className="size-4" />
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
