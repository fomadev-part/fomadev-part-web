import { BlurFade } from "@/components/ui/blur-fade";
import { PlanCard } from "@/components/shared/plan-card";
import { SectionTitle } from "@/components/shared/section-title";
import { maintenancePlans } from "@/data/offre";

export function Maintenance() {
  return (
    <section id="maintenance" className="mx-auto max-w-6xl px-6 py-16">
      <SectionTitle
        tag="MAINTENANCE"
        title="Nous restons après la livraison"
        description="Quatre formules, sans engagement, résiliables chaque mois. La surveillance est automatique 24h/24 ; les délais de réponse dépendent de la formule."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {maintenancePlans.map((plan, i) => (
          <BlurFade key={plan.id} delay={0.1 * i} inView className="h-full">
            <PlanCard plan={plan} kind="la maintenance" perMonth />
          </BlurFade>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-border bg-muted p-6">
        <p className="font-bold">Vous avez déjà une application, même créée par un autre ?</p>
        <p className="mt-1 text-muted-foreground">
          Nous la reprenons. Un audit de reprise vérifie d'abord le code, les accès et les
          sauvegardes, puis la maintenance commence. Pas besoin de payer une création chez nous.
        </p>
      </div>
    </section>
  );
}