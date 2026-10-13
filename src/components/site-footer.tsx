import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name} · {site.role}
        </p>
        <ul className="flex gap-4">
          <li>
            <a href={site.links.github} className="hover:text-foreground">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} className="hover:text-foreground">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="hover:text-foreground">
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
