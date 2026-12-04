import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <Logo size={32} />
          <p>{site.tagline}</p>
        </div>
        <p>{site.parent}</p>
        <div className="flex gap-6">
          <Link href="/contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}