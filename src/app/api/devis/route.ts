import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { quoteSchema } from "@/lib/validation";
import { deliverQuote } from "@/lib/quote-delivery";

export const runtime = "nodejs";

/** Délai minimal entre l’ouverture du formulaire et l’envoi (anti-robots). */
const MIN_FILL_MS = 3_000;
/** Limitation : 5 demandes par adresse IP toutes les 10 minutes. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
const MAX_BODY_BYTES = 16_000;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear(); // garde-fou mémoire
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "inconnu";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, code: "RATE_LIMITED", message: "Trop de demandes envoyées. Réessayez dans quelques minutes." },
      { status: 429 },
    );
  }

  // Refuse les corps de requête anormalement volumineux (une demande pèse quelques Ko).
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, code: "TOO_LARGE", message: "Requête trop volumineuse." }, { status: 413 });
  }

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) throw new Error("too large");
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, code: "BAD_REQUEST", message: "Requête invalide." }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION",
        message: "Certains champs sont invalides.",
        fields: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  const { website, startedAt, ...quote } = parsed.data;
  if (website || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: false, code: "REJECTED", message: "Requête refusée." }, { status: 400 });
  }

  const result = await deliverQuote(quote);
  if (result.ok) return NextResponse.json({ ok: true });

  if (result.reason === "not_configured") {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message: "L’envoi en ligne n’est pas encore activé. Transmettez votre demande via WhatsApp.",
      },
      { status: 503 },
    );
  }
  return NextResponse.json(
    { ok: false, code: "DELIVERY_FAILED", message: "L’envoi a échoué. Réessayez ou contactez-nous via WhatsApp." },
    { status: 502 },
  );
}
