import { LinkButton } from "@/components/shared/link-button";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-20 text-center">
      <p className="text-sm font-bold tracking-widest text-primary">CONTACT</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
        Parlons de votre application
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
        Écrivez-nous, nous réglons tout ensemble en discutant.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <LinkButton
          href={whatsappLink("Bonjour FomaDev-Part, je voudrais discuter de mon projet.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          Écrire sur WhatsApp
        </LinkButton>
        <LinkButton href={`mailto:${site.contact.email}`} variant="outline">
          Envoyer un e-mail
        </LinkButton>
      </div>
    </section>
  );
}