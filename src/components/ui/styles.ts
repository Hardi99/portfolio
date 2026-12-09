import { cn } from "@/lib/utils";

// Classes partagées, reprises de la maquette (competences-communaute.html).

/** `.wrap` : 1200 px de large dont 36 px de marge latérale (20 px sur mobile, 48 px dès lg). */
export const containerClass = "mx-auto w-full max-w-[1200px] px-5 text-muted-foreground sm:px-9 lg:px-12";

/** `section` : 72 px au-dessus, 24 px en dessous. */
export const sectionClass = "scroll-mt-20 pt-[72px] pb-6";

/** `h2` : 30 px / 1,15, 600, -0,03em, 10 px sous le surtitre. */
export const h2Class =
  "mt-2.5 text-[30px] leading-[1.15] font-semibold tracking-[-0.03em] text-foreground";

/** `.lead` : 15 px / 1,7, 10 px sous le titre, 600 px de large au plus. */
export const leadClass = "mt-2.5 max-w-[600px] text-[15px] leading-[1.7] text-muted-foreground";

// `.btn` : seuls transform (et opacity) sont animés ; le fond change sans transition.
const btnBase =
  "inline-flex items-center justify-center gap-1.5 rounded-[8px] border px-[18px] py-[10px] text-[14px] leading-[normal] font-medium whitespace-nowrap transition-transform duration-150 hover:-translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

/** `.btn.p` : fond = couleur du texte, texte = couleur du fond (inversé en thème clair). */
export const btnPrimaryClass = cn(
  btnBase,
  "border-foreground bg-foreground text-background hover:bg-inverse-hover",
);

/** `.btn` : contour fin, fond légèrement plus clair au survol. */
export const btnSecondaryClass = cn(
  btnBase,
  "border-border bg-transparent text-foreground hover:bg-subtle",
);

/** `.roles span` : puce de filtre arrondie. */
export function chipClass(active: boolean) {
  return cn(
    "inline-flex items-center gap-1.5 rounded-[99px] border px-3 py-1.5 text-[12.5px] leading-[normal]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
    active
      ? "border-foreground bg-foreground text-background"
      : "border-border text-muted-foreground hover:text-foreground",
  );
}

/** `.roles span small` : compteur de la puce. */
export const chipCountClass = "font-mono text-[0.8333em] opacity-60";
