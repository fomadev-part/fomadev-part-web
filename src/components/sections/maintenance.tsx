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
          Nous la reprenons. Un audit de reprise vérifie d&apos;abord le code, les accès et les
          sauvegardes, puis la maintenance commence. Pas besoin de payer une création chez nous.
        </p>
      </div>
      <div className="mt-8 rounded-2xl border border-border bg-card p-6">
        <p className="font-bold">Des versions claires, sans surprise</p>
        <p className="mt-1 text-muted-foreground">
          Nous gérons aussi la sortie de vos versions selon la logique SemVer
          (<span className="font-mono">MAJEUR.MINEUR.CORRECTIF</span>, par exemple 2.4.1).
          Vous savez toujours ce qui change à chaque mise à jour.
        </p>
        <ul className="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
          <li>
            <span className="font-mono font-bold text-primary">2.4.1 → 2.4.2</span>
            <br />
            Correctif : un bug est corrigé.
          </li>
          <li>
            <span className="font-mono font-bold text-primary">2.4.2 → 2.5.0</span>
            <br />
            Mineure : une nouvelle fonction est ajoutée, sans rien casser.
          </li>
          <li>
            <span className="font-mono font-bold text-primary">2.5.0 → 3.0.0</span>
            <br />
            Majeure : un changement important, annoncé à l&apos;avance.
          </li>
        </ul>
      </div>
    </section>
  );
}
