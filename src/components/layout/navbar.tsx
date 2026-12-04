import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { LinkButton } from "@/components/shared/link-button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { site } from "@/data/site";

const links = [
  { href: "/#creation", label: "Création" },
  { href: "/#maintenance", label: "Maintenance" },
  { href: "/#assistance", label: "Assistance" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link href="/" aria-label={`${site.name}, accueil`}>
          <Logo />
        </Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <LinkButton href="/contact" className="min-h-11 px-4 text-sm md:px-6 md:text-base">
            <span className="sm:hidden">Contact</span>
            <span className="hidden sm:inline">Nous contacter</span>
          </LinkButton>
        </div>
      </div>
    </header>
  );
}