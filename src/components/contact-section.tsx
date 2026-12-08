import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/eyebrow";
import { site } from "@/lib/site";

const linkClass =
  "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground";

export function ContactSection() {
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
      <div>
        <Eyebrow>04 · Contact</Eyebrow>
        <h2
          id="contact-title"
          className="mt-2.5 text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-[1.875rem]"
        >
          On se croise au prochain meetup ?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Ou écris-moi directement : poste, mission ou invitation à parler.
        </p>
        <ul className="mt-6 flex flex-col text-sm">
          <li>
            <a href={site.links.github} className={linkClass}>
              GitHub ↗
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} className={linkClass}>
              LinkedIn ↗
            </a>
          </li>
          <li>
            <a href={site.cvUrl} download className={linkClass}>
              CV (PDF) ↓
            </a>
          </li>
        </ul>
      </div>
      <div className="rounded-xl border bg-card p-6">
        <ContactForm />
      </div>
    </div>
  );
}
