"use client";

import { useSearchParams } from "next/navigation";

export function SelectedOffer() {
  const offre = useSearchParams().get("offre");
  if (!offre) return null;
  return (
    <p className="mb-8 rounded-xl border border-primary/40 bg-secondary px-4 py-3 text-sm">
      Vous êtes intéressé par : <strong>{offre}</strong>. Mentionnez-le dans votre message.
    </p>
  );
}