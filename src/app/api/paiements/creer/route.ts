import { NextResponse } from "next/server";
import { createSasPayCheckout } from "@/lib/saspay";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, description, phone, email, projetId, phase, currency } =
      body;

    if (!amount || Number(amount) <= 0) {
      return NextResponse.json(
        { error: "Montant invalide" },
        { status: 400 }
      );
    }

    if (!description) {
      return NextResponse.json(
        { error: "Description obligatoire" },
        { status: 400 }
      );
    }

    const payment = await createSasPayCheckout({
      amount: Number(amount),
      currency: currency || "USD",
      description,
      customerPhone: phone,
      customerEmail: email,
      metadata: {
        projetId: String(projetId || ""),
        phase: String(phase || ""),
      },
    });

    return NextResponse.json({
      success: true,
      payment,
      checkoutUrl:
        payment.checkout_url ||
        payment.payment_url ||
        payment.url ||
        null,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inconnue";
    console.error("Erreur création paiement:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}