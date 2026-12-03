import { SectionTitle } from "@/components/shared/section-title";
import { steps } from "@/data/steps";

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-16">
      <SectionTitle tag="COMMENT ÇA MARCHE" title="Six étapes, du brief à la maintenance" />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
            <span className="text-sm font-bold tracking-widest text-primary">ÉTAPE {i + 1}</span>
            <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
            <p className="mt-2 text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}