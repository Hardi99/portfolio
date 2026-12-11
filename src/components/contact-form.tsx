"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useActionState } from "react";

import { sendContactMessage, type ContactState } from "@/app/actions/contact";
import { btnPrimaryClass } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

const initialState: ContactState = { status: "idle" };

// `input, textarea` de la maquette : 14 px, fond de page, bordure fine, anneau accent au focus.
const fieldClass =
  "w-full rounded-[8px] border border-border bg-background px-3 py-2.5 text-[14px] leading-[normal] text-foreground outline-none placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-brand/20 aria-invalid:border-destructive";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div role="status" className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
        <div>
          <p className="font-medium text-foreground">Message envoyé, merci !</p>
          <p className="mt-1 text-[13.5px] text-muted-foreground">
            Je te réponds au plus vite à l&apos;adresse indiquée.
          </p>
        </div>
      </div>
    );
  }

  const { errors, values } = state;

  return (
    <form action={formAction} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Nom" error={errors?.name}>
          <input
            id="name"
            name="name"
            className={fieldClass}
            autoComplete="name"
            required
            defaultValue={values?.name}
            aria-invalid={!!errors?.name}
            aria-describedby={errors?.name ? "name-error" : undefined}
          />
        </Field>
        <Field id="email" label="Email" error={errors?.email}>
          <input
            id="email"
            name="email"
            className={fieldClass}
            type="email"
            autoComplete="email"
            required
            defaultValue={values?.email}
            aria-invalid={!!errors?.email}
            aria-describedby={errors?.email ? "email-error" : undefined}
          />
        </Field>
      </div>

      <Field
        id="company"
        label="Entreprise (facultatif)"
        error={errors?.company}
      >
        <input
          id="company"
          name="company"
          className={fieldClass}
          autoComplete="organization"
          defaultValue={values?.company}
          aria-invalid={!!errors?.company}
          aria-describedby={errors?.company ? "company-error" : undefined}
        />
      </Field>

      <Field id="message" label="Message" error={errors?.message}>
        <textarea
          id="message"
          name="message"
          className={cn(fieldClass, "min-h-[140px] resize-y")}
          rows={5}
          required
          defaultValue={values?.message}
          aria-invalid={!!errors?.message}
          aria-describedby={errors?.message ? "message-error" : undefined}
        />
      </Field>

      {/* Honeypot : masqué aux humains et aux lecteurs d'écran, rempli par les robots. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Site web</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] leading-[1.5] text-muted-foreground sm:max-w-[300px]">
          Tes informations servent uniquement à te répondre. Elles ne sont ni
          stockées, ni partagées.
        </p>
        <button
          type="submit"
          disabled={pending}
          className={cn(btnPrimaryClass, "shrink-0")}
        >
          {pending ? <Loader2 className="animate-spin" /> : <Send />}
          {pending ? "Envoi…" : "Envoyer le message"}
        </button>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-[13px] text-destructive">
          {state.message}
        </p>
      )}
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {/* `label` : 13 px, 500, 6 px au-dessus du champ. */}
      <label
        htmlFor={id}
        className="mb-1.5 block text-[13px] font-medium text-soft-foreground"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-[12px] text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
