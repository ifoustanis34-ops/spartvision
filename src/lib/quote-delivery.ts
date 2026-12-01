import "server-only";
import { budgetOptions, quoteServiceOptions } from "@/data/services";
import type { QuoteInput } from "./validation";

/**
 * Acheminement des demandes de devis.
 * Deux canaux sont pris en charge (configurables par variables d’environnement) :
 *  - Resend (e-mail)    : RESEND_API_KEY + QUOTE_TO_EMAIL (+ QUOTE_FROM_EMAIL)
 *  - Webhook JSON       : QUOTE_WEBHOOK_URL (Make, Zapier, n8n, API maison…)
 * Si aucun canal n’est configuré, la demande n’est PAS considérée comme envoyée.
 */

export type DeliveryResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed" };

export function isDeliveryConfigured() {
  return Boolean(
    (process.env.RESEND_API_KEY && process.env.QUOTE_TO_EMAIL) || process.env.QUOTE_WEBHOOK_URL,
  );
}

type Clean = Omit<QuoteInput, "website" | "startedAt">;

const serviceLabel = (v: string) => quoteServiceOptions.find((o) => o.value === v)?.label ?? v;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(q: Clean): [string, string][] {
  return [
    ["Nom complet", q.fullName],
    ["Téléphone", q.phone],
    ["E-mail", q.email],
    ["Prestation", serviceLabel(q.service)],
    ["Date souhaitée", q.date || "Non précisée"],
    ["Lieu", q.location],
    ["Budget estimatif", budgetOptions.includes(q.budget) ? q.budget : "—"],
  ];
}

async function sendWithResend(q: Clean) {
  const html = `
    <h2 style="font-family:Georgia,serif">Nouvelle demande de devis — SPART VISION</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
      ${rows(q)
        .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><strong>${esc(v)}</strong></td></tr>`)
        .join("")}
    </table>
    <h3 style="font-family:Georgia,serif">Description du projet</h3>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(q.message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM_EMAIL || "SPART VISION <onboarding@resend.dev>",
      to: process.env.QUOTE_TO_EMAIL!.split(",").map((s) => s.trim()),
      reply_to: q.email,
      subject: `Demande de devis — ${serviceLabel(q.service)} — ${q.fullName}`,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}

async function sendToWebhook(q: Clean) {
  const res = await fetch(process.env.QUOTE_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "quote_request",
      receivedAt: new Date().toISOString(),
      ...q,
      serviceLabel: serviceLabel(q.service),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
}

export async function deliverQuote(q: Clean): Promise<DeliveryResult> {
  if (!isDeliveryConfigured()) return { ok: false, reason: "not_configured" };

  const tasks: Promise<void>[] = [];
  if (process.env.RESEND_API_KEY && process.env.QUOTE_TO_EMAIL) tasks.push(sendWithResend(q));
  if (process.env.QUOTE_WEBHOOK_URL) tasks.push(sendToWebhook(q));

  const results = await Promise.allSettled(tasks);
  results
    .filter((r): r is PromiseRejectedResult => r.status === "rejected")
    .forEach((r) => console.error("[devis] échec d’acheminement :", r.reason));

  // Réussi si au moins un canal a effectivement accepté la demande.
  return results.some((r) => r.status === "fulfilled") ? { ok: true } : { ok: false, reason: "failed" };
}
