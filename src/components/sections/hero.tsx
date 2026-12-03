import { BlurFade } from "@/components/ui/blur-fade";
import { LinkButton } from "@/components/shared/link-button";
import { creationPlans } from "@/data/offre";
import { formatUsd } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";

const startingPrice = Math.min(...creationPlans.map((p) => p.price));

export function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pb-20 pt-16 text-center md:pt-24">
      <BlurFade delay={0.05}>
        <span className="inline-block rounded-full bg-secondary px-4 py-2 text-sm font-bold text-primary">
          Offre de lancement : 10 premiers clients
        </span>
      </BlurFade>
      <BlurFade delay={0.15}>
        <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
          Votre application, créée pour <span className="text-primary">{formatUsd(startingPrice)}</span>.
        </h1>
      </BlurFade>
      <BlurFade delay={0.25}>
        <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
          Web, mobile ou desktop. Nous créons, nous vous aidons à la mettre en ligne, et nous restons pour la maintenance.
        </p>
      </BlurFade>
      <BlurFade delay={0.35}>
        <div className="flex flex-col gap-4 sm:flex-row">
          <LinkButton
            href={whatsappLink("Bonjour FomaDev-Part, je voudrais créer une application.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Écrire sur WhatsApp
          </LinkButton>
          <LinkButton href="#creation" variant="outline">
            Voir les offres
          </LinkButton>
        </div>
      </BlurFade>
    </section>
  );
}