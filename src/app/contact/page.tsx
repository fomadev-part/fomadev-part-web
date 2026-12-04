import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { LinkButton } from "@/components/shared/link-button";
import { SectionTitle } from "@/components/shared/section-title";
import { SelectedOffer } from "@/components/sections/selected-offer";
import { channels, messageTemplate } from "@/data/contact";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact — FomaDev-Part",
  description: "Contactez FomaDev-Part par WhatsApp, téléphone, e-mail ou réseaux sociaux.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
        <SectionTitle
          tag="CONTACT"
          title="Parlons de votre projet"
          description={`Choisissez le moyen qui vous convient. Votre message arrive directement chez ${site.founder.name}, ${site.founder.role} de ${site.name}, qui le lit personnellement et vous répond.`}
        />
        <Suspense fallback={null}>
          <SelectedOffer />
        </Suspense>
        <ul className="flex flex-col gap-3">
          {channels.map((ch) => (
            <li
              key={ch.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <h2 className="text-lg font-bold">{ch.label}</h2>
                <p className="text-sm text-muted-foreground">{ch.detail}</p>
                <p className="mt-1 break-all font-mono text-sm">{ch.display}</p>
              </div>
              <div className="flex flex-col gap-2 sm:w-56 sm:shrink-0">
                {ch.actions.map((a) => (
                  <LinkButton
                    key={a.label}
                    href={a.href}
                    variant={a.primary ? "primary" : "outline"}
                    className="min-h-11"
                    {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {a.label}
                  </LinkButton>
                ))}
              </div>
            </li>
          ))}
        </ul>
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
                Retour à l&apos;accueil
            </LinkButton>
        </div>
      </main>
      <Footer />
    </>
  );
}