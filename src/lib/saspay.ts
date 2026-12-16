import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Lit une variable depuis l'environnement Cloudflare (runtime)
 * avec repli sur process.env (dev local / build).
 */
function getEnv(key: string): string | undefined {
  try {
    const { env } = getCloudflareContext();
    const value = (env as Record<string, unknown>)[key];
    if (typeof value === "string" && value.length > 0) {
      return value;
    }
  } catch {
    // Hors contexte Cloudflare (ex: build), on ignore
  }
  return process.env[key];
}

export interface CreatePaymentInput {
  amount: number;
  currency?: string;
  description: string;
  customerPhone?: string;
  customerEmail?: string;
  callbackUrl?: string;
  metadata?: Record<string, string>;
}

export async function createSasPayCheckout(input: CreatePaymentInput) {
  const apiKey = getEnv("SASPAY_API_KEY");
  const baseUrl =
    getEnv("SASPAY_BASE_URL") || "https://api.saspay.me/api/v1";
  const appUrl =
    getEnv("NEXT_PUBLIC_APP_URL") ||
    "https://fomadev-part-web.fomadev0.workers.dev";

  if (!apiKey) {
    throw new Error("SASPAY_API_KEY manquante dans les variables Cloudflare");
  }

  const payload = {
    amount: input.amount,
    currency: input.currency || "USD",
    description: input.description,
    customer_phone: input.customerPhone,
    customer_email: input.customerEmail,
    callback_url:
      input.callbackUrl || `${appUrl}/api/paiements/webhook`,
    metadata: input.metadata || {},
  };

  const res = await fetch(`${baseUrl}/payments/checkout/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      `SasPay error (${res.status}): ${JSON.stringify(data)}`
    );
  }

  return data;
}