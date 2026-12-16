import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

function getWebhookSecret(): string | undefined {
  try {
    const { env } = getCloudflareContext();
    const value = (env as Record<string, unknown>).SASPAY_WEBHOOK_SECRET;
    if (typeof value === "string" && value.length > 0) {
      return value;
    }
  } catch {
    // Hors contexte Cloudflare
  }
  return process.env.SASPAY_WEBHOOK_SECRET;
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signatureHeader = req.headers.get("x-webhook-signature");
  const timestamp = req.headers.get("x-webhook-timestamp");
  const secret = getWebhookSecret();

  if (!secret) {
    console.error("SASPAY_WEBHOOK_SECRET manquant");
    return NextResponse.json(
      { error: "Configuration serveur incomplète" },
      { status: 500 }
    );
  }

  if (!signatureHeader || !timestamp) {
    return NextResponse.json(
      { error: "En-têtes de signature manquants" },
      { status: 400 }
    );
  }

  // 1. Anti-rejeu : rejeter si le timestamp date de plus de 5 minutes
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - Number(timestamp)) > 300) {
    return NextResponse.json(
      { error: "Requête expirée" },
      { status: 400 }
    );
  }

  // 2. Certains services préfixent "sha256="
  const cleanSignature = signatureHeader.replace(/^sha256=/, "");

  // 3. Calcul HMAC-SHA256
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${rawBody}`)
    .digest("hex");

  // 4. Comparaison timing-safe
  const sigBuffer = Buffer.from(cleanSignature, "utf8");
  const expBuffer = Buffer.from(expected, "utf8");

  if (
    sigBuffer.length !== expBuffer.length ||
    !crypto.timingSafeEqual(sigBuffer, expBuffer)
  ) {
    console.error("Signature webhook invalide");
    return NextResponse.json(
      { error: "Signature invalide" },
      { status: 401 }
    );
  }

  // 5. Traitement de l'événement
  let event: Record<string, unknown>;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "JSON invalide" }, { status: 400 });
  }

  console.log("Webhook SasPay validé:", JSON.stringify(event));

  // Ici plus tard : mise à jour du statut de phase (Phase 2 / Phase 3) en D1/KV

  return NextResponse.json({ received: true }, { status: 200 });
}

export async function GET() {
  return NextResponse.json({ status: "ok" }, { status: 200 });
}