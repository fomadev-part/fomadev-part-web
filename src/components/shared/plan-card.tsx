import { LinkButton } from "@/components/shared/link-button";
import type { Plan } from "@/data/offre";
import { formatUsd } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function PlanCard({
  plan,
  kind,
  perMonth = false,
}: {
  plan: Plan;
  kind: string;
  perMonth?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-4 rounded-2xl border bg-card p-7 text-card-foreground",
        plan.popular ? "border-2 border-primary" : "border-border",
      )}
    >
      {plan.popular && (
        <span className="text-xs font-bold tracking-widest text-primary">LE PLUS CHOISI</span>
      )}
      <h3 className="text-xl font-bold">{plan.name}</h3>
      <div>
        <p className="text-4xl font-extrabold">
          {formatUsd(plan.price)}
          {perMonth && (
            <span className="text-base font-medium text-muted-foreground">/mois</span>
          )}
        </p>
        {plan.altPrice && (
          <p className="mt-1 text-sm text-muted-foreground">
            Prix pour le web. {plan.altPrice.label} : {formatUsd(plan.altPrice.price)}
          </p>
        )}
      </div>
      <p className="text-muted-foreground">{plan.description}</p>
      <ul className="flex flex-1 flex-col gap-2 text-sm text-muted-foreground">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2">
            <span aria-hidden className="text-primary">✓</span>
            {f}
          </li>
        ))}
      </ul>
      <LinkButton
        href={whatsappLink(`Bonjour FomaDev-Part, je suis intéressé par ${kind} ${plan.name}.`)}
        target="_blank"
        rel="noopener noreferrer"
        variant={plan.popular ? "primary" : "outline"}
      >
        Choisir {plan.name}
      </LinkButton>
    </div>
  );
}