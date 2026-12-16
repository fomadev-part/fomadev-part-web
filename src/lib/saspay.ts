const SASPAY_BASE_URL =
  process.env.SASPAY_BASE_URL || "https://api.saspay.me/api/v1";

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
  const apiKey = process.env.SASPAY_API_KEY;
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
      input.callbackUrl ||
      `${process.env.NEXT_PUBLIC_APP_URL || "https://fomadev-part-web.fomadev0.workers.dev"}/api/paiements/webhook`,
    metadata: input.metadata || {},
  };

  const res = await fetch(`${SASPAY_BASE_URL}/payments/checkout/`, {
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

  return data; // Contient généralement checkout_url, reference, etc.
}