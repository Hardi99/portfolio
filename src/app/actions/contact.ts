"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { escapeHtml, sendMail } from "@/server/mail";
import { isRateLimited } from "@/server/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Indique ton nom.").max(100, "100 caractères maximum."),
  email: z.email("Adresse email invalide.").trim().max(200),
  company: z.string().trim().max(100, "100 caractères maximum.").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Ton message est un peu court (10 caractères minimum).")
    .max(5000, "5 000 caractères maximum."),
});

type ContactFields = z.infer<typeof contactSchema>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof ContactFields, string>>;
  /** Valeurs renvoyées pour pré-remplir le formulaire après une erreur. */
  values?: Partial<ContactFields>;
};

const RATE_LIMIT = { count: 3, windowMs: 10 * 60 * 1000 };

export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? "") || undefined,
    message: String(formData.get("message") ?? ""),
  };

  // Honeypot : champ invisible pour un humain. S'il est rempli, c'est un robot :
  // on fait semblant d'avoir envoyé pour ne pas l'aider à s'adapter.
  if (formData.get("website")) return { status: "success" };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof ContactFields;
      errors[field] ??= issue.message;
    }
    return { status: "error", message: "Certains champs sont à corriger.", errors, values: raw };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(`contact:${ip}`, RATE_LIMIT.count, RATE_LIMIT.windowMs)) {
    return {
      status: "error",
      message: "Trop de messages envoyés. Réessaie dans quelques minutes.",
      values: raw,
    };
  }

  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
  if (!recipient) {
    console.error("CONTACT_RECIPIENT_EMAIL manquante : message de contact non envoyé.");
    return { status: "error", message: "L'envoi est indisponible pour le moment.", values: raw };
  }

  const { name, email, company, message } = parsed.data;
  const from = company ? `${name} (${company})` : name;

  try {
    await sendMail({
      to: recipient,
      replyTo: email,
      subject: `Portfolio : message de ${from}`,
      text: `De : ${from} <${email}>\n\n${message}`,
      html: `<p><strong>De :</strong> ${escapeHtml(from)} &lt;${escapeHtml(email)}&gt;</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "L'envoi a échoué. Réessaie, ou écris-moi directement par email.",
      values: raw,
    };
  }

  return { status: "success" };
}
