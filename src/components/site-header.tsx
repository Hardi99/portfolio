import Link from "next/link";

import { ActiveSectionNav } from "@/components/active-section-nav";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { navigation, site } from "@/lib/site";

const linkClass =
  "inline-flex min-h-11 items-center px-2 text-muted-foreground transition-colors hover:text-foreground";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-2 px-4">
        <Link href="/" className="mr-auto font-semibold tracking-tight">
          {site.name}
        </Link>

        <nav aria-label="Navigation principale" className="hidden sm:block">
          <ActiveSectionNav items={navigation} />
        </nav>

        <ThemeToggle />

        <MobileMenu linkClass={linkClass} />
      </div>
    </header>
  );
}
