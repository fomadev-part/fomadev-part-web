import { SectionTitle } from "@/components/shared/section-title";
import { faq } from "@/data/faq";

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-16">
      <SectionTitle tag="QUESTIONS FRÉQUENTES" title="Vous vous demandez peut-être" />
      <div className="flex flex-col gap-3">
        {faq.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-border bg-card p-5 open:bg-muted">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
              {item.q}
              <span aria-hidden className="text-xl text-primary transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}