import Link from "next/link";

import { ActiveSectionNav } from "@/components/active-section-nav";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { containerClass } from "@/components/ui/styles";
import { navigation, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const mobileLinkClass =
  "inline-flex min-h-11 items-center px-2 text-muted-foreground transition-colors hover:text-foreground";

// `header.top` de la maquette : 56 px, collant, fond flouté, texte en 13 px.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/82 backdrop-blur-[10px]">
      <div className={cn(containerClass, "flex h-14 items-center gap-2 text-[13px]")}>
        <Link href="/" className="mr-auto font-semibold text-foreground">
          {site.name}
        </Link>

        <nav aria-label="Navigation principale" className="hidden sm:block">
          <ActiveSectionNav items={navigation} />
        </nav>

        <ThemeToggle />

        <MobileMenu linkClass={mobileLinkClass} />
      </div>
    </header>
  );
}
