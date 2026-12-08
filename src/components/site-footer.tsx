import { containerClass } from "@/components/ui/styles";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const linkClass = "hover:text-foreground";

// Comme dans la maquette, le pied de page est dans le conteneur : la bordure
// s'arrête aux marges du contenu.
export function SiteFooter() {
  return (
    <footer className={cn(containerClass, "mt-[60px]")}>
      <div className="flex flex-col gap-2 border-t border-border pt-[22px] pb-[30px] text-[12.5px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name} · {site.role}
        </p>
        <ul className="flex gap-4">
          <li>
            <a href={site.links.github} className={linkClass}>
              GitHub
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} className={linkClass}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
