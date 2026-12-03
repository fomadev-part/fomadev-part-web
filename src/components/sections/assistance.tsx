import { BlurFade } from "@/components/ui/blur-fade";
import { LinkButton } from "@/components/shared/link-button";
import { SectionTitle } from "@/components/shared/section-title";
import { whatsappLink } from "@/lib/whatsapp";

const points = [
  "Nous créons vos comptes (e-mail, domaine, serveur) à votre nom.",
  "Nous achetons à votre place avec l'argent que vous nous envoyez, au prix réel.",
  "Vous recevez les factures et tous les accès à la fin.",
];

export function Assistance() {
  return (
    <section id="assistance" className="mx-auto max-w-6xl px-6 py-16">
      <BlurFade inView>
        <div className="rounded-3xl border border-border bg-muted p-8 md:p-12">
          <SectionTitle
            tag="ASSISTANCE ACHAT"
            title="Pas de carte bancaire ? Pas de problème."
            description="Service gratuit. Nous vous aidons à acheter votre serveur, votre domaine et vos services cloud."
          />
          <ul className="mb-8 flex max-w-2xl flex-col gap-3 text-muted-foreground">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden className="text-primary">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <LinkButton
            href={whatsappLink("Bonjour FomaDev-Part, j'ai besoin d'aide pour acheter un serveur ou un domaine.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Demander de l'aide
          </LinkButton>
        </div>
      </BlurFade>
    </section>
  );
}