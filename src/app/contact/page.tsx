import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { LinkButton } from "@/components/shared/link-button";
import { SectionTitle } from "@/components/shared/section-title";
import { SelectedOffer } from "@/components/sections/selected-offer";
import { channels, messageTemplate } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact — FomaDev-Part",
  description: "Contactez FomaDev-Part par WhatsApp, téléphone, e-mail ou réseaux sociaux.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
        <SectionTitle
          tag="CONTACT"
          title="Parlons de votre projet"
          description="Choisissez le moyen qui vous convient. Votre message arrive directement chez nous : nous le lisons personnellement, puis nous vous répondons."
        />
        <Suspense fallback={null}>
          <SelectedOffer />
        </Suspense>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((ch) => (
            <div key={ch.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
              <h2 className="text-lg font-bold">{ch.label}</h2>
              <p className="text-sm text-muted-foreground">{ch.detail}</p>
              <p className="break-all font-mono text-sm">{ch.display}</p>
              <LinkButton
                href={ch.href}
                variant="outline"
                className="mt-auto"
                {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {ch.cta}
              </LinkButton>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-border bg-muted p-6">
          <h2 className="text-lg font-bold">Pour gagner du temps</h2>
          <p className="mt-1 text-muted-foreground">
            Copiez ce modèle dans votre premier message et complétez-le. Nous pourrons alors vous
            répondre plus précisément.
          </p>
          <p className="mt-4 whitespace-pre-line rounded-xl bg-card p-4 font-mono text-sm">
            {messageTemplate}
          </p>
        </div>
        <div className="mt-8">
          <LinkButton href="/" variant="outline">
            Retour à l'accueil
          </LinkButton>
        </div>
      </main>
      <Footer />
    </>
  );
}