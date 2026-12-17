import { NextResponse } from "next/server";
import { createSasPayCheckout } from "@/lib/saspay";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      amount,
      description,
      phone,
      email,
      name,
      country,
      projetId,
      phase,
      currency,
    } = body;

    if (!amount || Number(amount) <= 0) {
      return NextResponse.json(
        { error: "Montant invalide" },
        { status: 400 }
      );
    }

    const payment = await createSasPayCheckout({
      amount: Number(amount),
      currency: currency || "USD",
      description: description || "FomaDev-Part",
      customerPhone: phone,
      customerEmail: email,
      customerName: name,
      country,
      metadata: {
        projetId: String(projetId || ""),
        phase: String(phase || ""),
      },
    });

    // SasPay renvoie généralement les infos dans payment.data
    const data = payment?.data ?? payment;

    const checkoutUrl =
      data?.checkout_url ||
      payment?.checkout_url ||
      payment?.payment_url ||
      payment?.url ||
      null;

    const paymentId = data?.id || payment?.id || null;
    const status = data?.status || payment?.status || null;

    return NextResponse.json({
      success: true,
      checkoutUrl,
      paymentId,
      status,
      payment,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur";
    console.error("Erreur création paiement:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}