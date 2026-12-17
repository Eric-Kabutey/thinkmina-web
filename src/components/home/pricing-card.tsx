import { ButtonLink } from '#/components/common/button-link'
import { Icon } from '#/components/common/icon'
import { pricingCopy } from '#/content/hub'
import { cn } from '#/lib/utils'
import type { PricingPackage } from '#/types'

export function PricingCard({
  item,
  quoteHref,
}: {
  item: PricingPackage
  quoteHref: string
}) {
  const featured = Boolean(item.featured)

  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-3xl p-6 sm:p-7',
        featured
          ? 'bg-primary text-primary-foreground'
          : 'border border-border bg-card',
      )}
    >
      <div className="flex min-h-7 items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        {featured && (
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            {pricingCopy.featured}
          </span>
        )}
      </div>
      <p
        className={cn(
          'mt-2 text-sm leading-relaxed',
          featured ? 'text-primary-foreground/70' : 'text-muted-foreground',
        )}
      >
        {item.audience}
      </p>
      <div
        className={cn(
          'mt-6 border-y py-5',
          featured ? 'border-primary-foreground/15' : 'border-border',
        )}
      >
        <p className="font-display text-3xl font-normal tracking-tight">
          {item.price ?? pricingCopy.customQuote}
        </p>
        <p
          className={cn(
            'mt-1 text-sm',
            featured ? 'text-primary-foreground/60' : 'text-muted-foreground',
          )}
        >
          {item.unit}
        </p>
      </div>
      <p className="mt-5 text-xs font-medium tracking-wide uppercase opacity-60">
        {pricingCopy.includes}
      </p>
      <ul className="mt-3 flex flex-1 flex-col gap-2.5 text-sm">
        {item.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
              <Icon name="check" className="size-2.5" strokeWidth={3} />
            </span>
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink
        label={pricingCopy.cta}
        href={quoteHref}
        variant={featured ? 'light' : 'primary'}
        className="mt-7 w-full"
      />
    </article>
  )
}
