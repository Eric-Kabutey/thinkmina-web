import { Icon } from '#/components/common/icon'
import { agencyPackagesCopy } from '#/content/agency'
import type { PricingPackage } from '#/types'

export function PlanDetails({ plan }: { plan: PricingPackage }) {
  const copy = agencyPackagesCopy

  return (
    <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
      <div>
        <p className="text-xs text-muted-foreground">{copy.from}</p>
        <p className="mt-1 text-2xl font-normal tracking-tight">
          {plan.price ?? copy.customQuote}
        </p>
        <p className="text-sm text-muted-foreground">{plan.unit}</p>
      </div>
      <ul className="flex flex-col gap-2 border-t border-border pt-5 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Icon
              name="check"
              className="mt-0.5 size-4 shrink-0 text-accent-ink"
            />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}
