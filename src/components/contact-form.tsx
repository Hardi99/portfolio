"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useActionState } from "react";

import { sendContactMessage, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-xl border p-6">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
        <div>
          <p className="font-medium">Message envoyé, merci !</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Je te réponds au plus vite à l&apos;adresse indiquée.
          </p>
        </div>
      </div>
    );
  }

  const { errors, values } = state;

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nom" error={errors?.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={values?.name}
            aria-invalid={!!errors?.name}
            aria-describedby={errors?.name ? "name-error" : undefined}
          />
        </Field>
        <Field id="email" label="Email" error={errors?.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values?.email}
            aria-invalid={!!errors?.email}
            aria-describedby={errors?.email ? "email-error" : undefined}
          />
        </Field>
      </div>

      <Field id="company" label="Entreprise (facultatif)" error={errors?.company}>
        <Input
          id="company"
          name="company"
          autoComplete="organization"
          defaultValue={values?.company}
          aria-invalid={!!errors?.company}
          aria-describedby={errors?.company ? "company-error" : undefined}
        />
      </Field>

      <Field id="message" label="Message" error={errors?.message}>
        <Textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={values?.message}
          aria-invalid={!!errors?.message}
          aria-describedby={errors?.message ? "message-error" : undefined}
        />
      </Field>

      {/* Honeypot : masqué aux humains et aux lecteurs d'écran, rempli par les robots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Site web</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Tes informations servent uniquement à te répondre. Elles ne sont ni stockées, ni
          partagées.
        </p>
        <Button type="submit" size="lg" disabled={pending} className="shrink-0">
          {pending ? <Loader2 className="animate-spin" /> : <Send />}
          {pending ? "Envoi…" : "Envoyer"}
        </Button>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-destructive">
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
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
