"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { navigation } from "@/lib/site";

// Menu compact sur mobile : <details> s'ouvre sans JavaScript, et se referme
// au clic sur un lien (l'en-tête persiste entre les navigations).
export function MobileMenu({ linkClass }: { linkClass: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={detailsRef} className="relative sm:hidden">
      <summary
        aria-label="Ouvrir le menu"
        className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg hover:bg-muted [&::-webkit-details-marker]:hidden"
      >
        <Menu className="size-5" />
      </summary>
      <nav
        aria-label="Navigation principale"
        className="absolute right-0 mt-2 w-48 rounded-xl border bg-popover p-2 shadow-lg"
      >
        <ul className="flex flex-col text-sm">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${linkClass} w-full`}
                onClick={() => detailsRef.current?.removeAttribute("open")}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
