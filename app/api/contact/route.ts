import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

/** Taille max du JSON entrant, pour borner la lecture du corps. */
const MAX_BODY_BYTES = 16_384;
/** Fenêtre et plafond d’envois Resend par adresse, pour borner la dépense. */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_HITS = 5;
const RESEND_TIMEOUT_MS = 10_000;

const hitsByClient = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || request.headers.get("x-real-ip") || "unknown";
}

function tooManyRequests(key: string): boolean {
  const now = Date.now();
  const recent = (hitsByClient.get(key) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_HITS) {
    hitsByClient.set(key, recent);
    return true;
  }
  recent.push(now);
  hitsByClient.set(key, recent);
  return false;
}

/** Envoi du formulaire de contact via Resend. Aucun secret n’est exposé au client. */
export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 });
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw) as unknown;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Vérifiez les champs du formulaire.", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  // Leurre anti-spam : on simule un succès sans envoyer d’e-mail.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  if (tooManyRequests(clientKey(request))) {
    return NextResponse.json(
      { error: "Trop de messages envoyés. Réessayez dans quelques minutes." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      { error: "Le service d’envoi n’est pas configuré. Réessayez plus tard." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const { name, email, company, message } = parsed.data;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);

  try {
    const { error } = await resend.emails.send(
      {
        from,
        to,
        replyTo: email,
        subject: `Nouveau message Lumen — ${name}`,
        text: [
          `Nom : ${name}`,
          `E-mail : ${email}`,
          `Entreprise : ${company || "—"}`,
          "",
          message,
        ].join("\n"),
      },
      { signal: controller.signal },
    );

    if (error) {
      return NextResponse.json(
        { error: "L’envoi a échoué. Réessayez dans un instant." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "L’envoi a échoué. Réessayez dans un instant." },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
