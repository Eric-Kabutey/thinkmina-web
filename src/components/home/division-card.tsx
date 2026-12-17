import { Icon } from '#/components/common/icon'
import { DivisionVisual } from '#/components/division/division-visual'
import type { Division } from '#/types'

// The card names its division so its eyebrow and visual pick up that division's accent.
export function DivisionCard({ division }: { division: Division }) {
  return (
    <a
      href={`/${division.slug}`}
      data-division={division.slug}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-surface transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      <div className="relative flex h-64 items-end justify-center overflow-hidden px-6 pt-8 sm:h-72">
        <DivisionVisual slug={division.slug} />
      </div>
      <div className="flex flex-col items-center gap-3 px-6 pt-6 pb-8 text-center">
        <p className="text-sm font-medium text-accent-ink">
          {division.number} / {division.tagline}
        </p>
        <h3 className="font-display text-2xl leading-tight font-medium tracking-tight sm:text-[1.75rem]">
          {division.name}
        </h3>
        <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
          {division.summary}
        </p>
        <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium">
          {division.enterLabel}
          <Icon
            name="arrow-right"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </a>
  )
}
