import { Download } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/eyebrow";
import { h2Class, leadClass } from "@/components/ui/styles";
import { site } from "@/lib/site";

// `.links a` : 14 px, couleur du texte, accent au survol. Les liens sont espacés de plus de
// 24 px de centre à centre (exception d'espacement du critère 2.5.8).
const linkClass = "inline-flex items-center gap-2 text-foreground hover:text-brand";
const iconClass = "size-4 shrink-0 text-muted-foreground";

// `.contact` de la maquette : 1fr / 1,1fr, 40 px d'écart, alignées en haut.
export function ContactSection() {
  return (
    <div className="grid items-start gap-10 md:grid-cols-[1fr_1.1fr]">
      <div>
        <Eyebrow>04 · Contact</Eyebrow>
        <h2 id="contact-title" className={h2Class}>
          On se croise au prochain meetup ?
        </h2>
        <p className={leadClass}>Ou écris-moi directement : je cherche un CDI à partir d&apos;octobre 2026.</p>
        <ul className="mt-[22px] grid gap-2.5 text-[14px]">
          <li>
            <a href={site.links.github} className={linkClass}>
              <GithubIcon aria-hidden="true" className={iconClass} />
              GitHub
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} className={linkClass}>
              <LinkedinIcon aria-hidden="true" className={iconClass} />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={site.cvUrl} download className={linkClass}>
              <Download aria-hidden="true" className={iconClass} />
              CV (PDF)
            </a>
          </li>
        </ul>
      </div>
      <div className="rounded-[12px] border border-border bg-card p-5">
        <ContactForm />
      </div>
    </div>
  );
}
