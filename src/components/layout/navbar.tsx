import { Logo } from "@/components/shared/logo";
import { LinkButton } from "@/components/shared/link-button";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

const links = [
  { href: "#creation", label: "Création" },
  { href: "#maintenance", label: "Maintenance" },
  { href: "#assistance", label: "Assistance" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a href="#top" aria-label={`${site.name}, accueil`}>
          <Logo />
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <LinkButton
          href={whatsappLink("Bonjour FomaDev-Part, je souhaite en savoir plus sur vos offres.")}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-11 px-4 text-sm md:px-6 md:text-base"
        >
          <span className="hidden sm:inline">Écrire sur&nbsp;</span>WhatsApp
        </LinkButton>
      </div>
    </header>
  );
}