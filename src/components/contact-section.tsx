import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/eyebrow";
import { h2Class } from "@/components/ui/styles";

// Desktop : le logo du site en grand à gauche, le formulaire à droite.
// Mobile : le formulaire seul. GitHub et LinkedIn sont dans le pied de page.
export function ContactSection() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div
        aria-hidden="true"
        className="hidden aspect-square w-full max-w-[420px] items-center justify-center justify-self-center rounded-[48px] border border-border bg-card md:flex"
      >
        <span className="text-[clamp(120px,14vw,200px)] leading-none font-bold tracking-[-0.06em] text-brand">
          HT
        </span>
      </div>
      <div>
        <Eyebrow>04 · Contact</Eyebrow>
        <h2 id="contact-title" className={h2Class}>
          Écris-moi
        </h2>
        <div className="mt-6 rounded-[12px] border border-border bg-card p-5">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
