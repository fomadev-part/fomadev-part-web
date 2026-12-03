import { BlurFade } from "@/components/ui/blur-fade";
import { PlanCard } from "@/components/shared/plan-card";
import { SectionTitle } from "@/components/shared/section-title";
import { creationPlans, notIncludedNote } from "@/data/offre";

export function Creation() {
  return (
    <section id="creation" className="mx-auto max-w-6xl px-6 py-16">
      <SectionTitle
        tag="CRÉATION"
        title="Solo, Duo ou Trio"
        description="Choisissez les plateformes dont vous avez besoin. Le code est livré à votre nom."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {creationPlans.map((plan, i) => (
          <BlurFade key={plan.id} delay={0.1 * i} inView className="h-full">
            <PlanCard plan={plan} kind="la formule" />
          </BlurFade>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">{notIncludedNote}</p>
    </section>
  );
}