import { getCloudflareContext } from "@opennextjs/cloudflare";

function getEnv(key: string): string | undefined {
  try {
    const { env } = getCloudflareContext();
    const value = (env as Record<string, unknown>)[key];
    if (typeof value === "string" && value.length > 0) return value;
  } catch {}
  return process.env[key];
}

export interface CreatePaymentInput {
  amount: number;
  currency?: string;
  description?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  country?: string;
  returnUrl?: string;
  metadata?: Record<string, string>;
}

export async function createSasPayCheckout(input: CreatePaymentInput) {
  const apiKey = getEnv("SASPAY_API_KEY");
  const baseUrl = getEnv("SASPAY_BASE_URL") || "https://api.saspay.me/api/v1";

  if (!apiKey) {
    throw new Error("SASPAY_API_KEY manquante dans les variables Cloudflare");
  }

  // SasPay exige un montant sous forme de chaîne décimale ("25.00")
  const amountStr = Number(input.amount).toFixed(2);

  // Champs obligatoires : customer_email et customer_name
  const customerEmail = input.customerEmail || "client@fomadev-part.app";
  const customerName = input.customerName || "Client FomaDev";

  const payload: Record<string, unknown> = {
    amount: amountStr,
    currency: input.currency || "USD",
    customer_email: customerEmail,
    customer_name: customerName,
    description: input.description || "Paiement FomaDev-Part",
    metadata: input.metadata || {},
  };

  if (input.customerPhone) payload.customer_phone = input.customerPhone;
  if (input.country) payload.country = input.country;
  if (input.returnUrl) payload.return_url = input.returnUrl;

  const res = await fetch(`${baseUrl}/checkout-sessions/`, {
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
    throw new Error(`SasPay error (${res.status}): ${JSON.stringify(data)}`);
  }

  return data; // contient checkout_url, id, etc.
}