import { Marquee } from "@/components/ui/marquee";
import { SectionTitle } from "@/components/shared/section-title";
import { defaultStack, otherTech } from "@/data/stack";

export function Technologies() {
  return (
    <section id="technologies" className="mx-auto max-w-6xl px-6 py-16">
      <SectionTitle
        tag="TECHNOLOGIES"
        title="Votre stack, ou la nôtre par défaut"
        description="Nous faisons tout. Sans préférence de votre part, nous utilisons cette stack."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {defaultStack.map((s) => (
          <div key={s.role} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">{s.role}</p>
            <p className="mt-1 text-xl font-bold">{s.tech}</p>
          </div>
        ))}
      </div>
      <p className="mb-4 mt-10 text-sm text-muted-foreground">
        Et aussi, selon vos besoins :
      </p>
      <Marquee pauseOnHover className="[--duration:40s]">
        {otherTech.map((t) => (
          <span key={t} className="rounded-full border border-border bg-card px-5 py-2 text-sm font-medium">
            {t}
          </span>
        ))}
      </Marquee>
    </section>
  );
}