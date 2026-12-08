import { containerClass } from "@/components/ui/styles";
import { getNow } from "@/lib/now";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Comme dans la maquette, le pied de page est dans le conteneur : la bordure
// s'arrête aux marges du contenu. Spec 3.6 : « © année · nom · Next.js · Vercel ».
// L'année vient de getNow (mis en cache) : pas de `new Date()` dans un Server Component.
export async function SiteFooter() {
  const { year } = await getNow();
  return (
    <footer className={cn(containerClass, "mt-[60px]")}>
      <div className="border-t border-border pt-[22px] pb-[30px] text-[12.5px] text-muted-foreground">
        <p>
          © {year} {site.name} · Next.js · Vercel
        </p>
      </div>
    </footer>
  );
}
