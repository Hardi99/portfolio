import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/eyebrow";
import { h2Class } from "@/components/ui/styles";

// Section réduite au formulaire ; GitHub et LinkedIn sont dans le pied de page.
export function ContactSection() {
  return (
    <div className="mx-auto max-w-[640px]">
      <Eyebrow>04 · Contact</Eyebrow>
      <h2 id="contact-title" className={h2Class}>
        Écris-moi
      </h2>
      <div className="mt-6 rounded-[12px] border border-border bg-card p-5">
        <ContactForm />
      </div>
    </div>
  );
}
