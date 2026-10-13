import "server-only";

import { Resend } from "resend";

let client: Resend | undefined;

function getClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY manquante dans les variables d'environnement.");
  client ??= new Resend(apiKey);
  return client;
}

/** À appliquer sur toute donnée saisie par un visiteur avant de l'insérer dans du HTML. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type MailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

export async function sendMail({ to, subject, html, text, replyTo }: MailInput): Promise<void> {
  const from = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";
  const { error } = await getClient().emails.send({ from, to, subject, html, text, replyTo });
  if (error) throw new Error(`Envoi Resend échoué : ${error.message}`);
}
