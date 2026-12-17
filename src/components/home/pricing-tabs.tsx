import { pricingCopy } from '#/content/hub'
import { cn } from '#/lib/utils'
import type { Division, DivisionSlug } from '#/types'
import type { KeyboardEvent } from 'react'

// Arrow keys move between tabs, following the WAI-ARIA tabs pattern.
export function PricingTabs({
  divisions,
  active,
  onChange,
}: {
  divisions: Array<Division>
  active: DivisionSlug
  onChange: (slug: DivisionSlug) => void
}) {
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    const step = event.key === 'ArrowRight' ? 1 : -1
    const index = divisions.findIndex((division) => division.slug === active)
    const next = divisions.at((index + step) % divisions.length)
    if (!next) return
    onChange(next.slug)
    document.getElementById(`pricing-tab-${next.slug}`)?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={pricingCopy.tabsLabel}
      onKeyDown={onKeyDown}
      className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:inline-flex sm:self-center sm:rounded-full sm:border sm:border-border sm:bg-card sm:p-1"
    >
      {divisions.map((division) => {
        const selected = division.slug === active
        return (
          <button
            key={division.slug}
            id={`pricing-tab-${division.slug}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls="pricing-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(division.slug)}
            className={cn(
              'h-10 shrink-0 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
              selected
                ? 'bg-primary text-primary-foreground'
                : 'border border-border text-foreground/70 hover:text-foreground sm:border-transparent',
            )}
          >
            {division.shortName}
          </button>
        )
      })}
    </div>
  )
}
