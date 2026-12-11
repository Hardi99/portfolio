import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/eyebrow";
import { h2Class, leadClass } from "@/components/ui/styles";

// Titre en tête de section, comme les autres. Puis, sur desktop, le logo du site en grand
// à gauche et le formulaire à droite ; sur mobile, le formulaire seul.
// GitHub et LinkedIn sont dans le pied de page.
export function ContactSection() {
  return (
    <>
      <Eyebrow>04 · Contact</Eyebrow>
      <h2 id="contact-title" className={h2Class}>
        Écris-moi
      </h2>
      <p className={leadClass}>
        Une mission, un projet ou une question : laisse-moi un message, je te réponds par email.
      </p>
      <div className="mt-7 grid items-center gap-10 md:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div
          aria-hidden="true"
          className="hidden aspect-square w-full max-w-[400px] items-center justify-center justify-self-center rounded-[48px] border border-border bg-card md:flex"
        >
          <span className="text-[clamp(120px,14vw,190px)] leading-none font-bold tracking-[-0.06em] text-brand">
            HT
          </span>
        </div>
        <div className="rounded-[12px] border border-border bg-card p-5 sm:p-6">
          <ContactForm />
        </div>
      </div>
    </>
  );
}
