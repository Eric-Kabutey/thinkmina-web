import { cn } from '#/lib/utils'
import type { DivisionSlug } from '#/types'

interface HeroChip {
  id: string
  label: string
  href?: string
  // Colours the dot with that division's accent instead of the page's.
  division?: DivisionSlug
}

// Small glass tags under a dark hero listing what the page covers.
// Compact heroes keep them on one sideways-scrolling row on phones, bleeding to the screen edge.
export function HeroChips({
  title,
  items,
  compact,
}: {
  title: string
  items: Array<HeroChip>
  compact?: boolean
}) {
  const chip =
    'flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs whitespace-nowrap text-white/85 backdrop-blur sm:text-sm'

  return (
    <>
      <p
        className={cn(
          'mt-12 text-xs font-medium tracking-wide text-white/50 uppercase',
          compact && 'max-sm:hidden',
        )}
      >
        {title}
      </p>
      <ul
        className={cn(
          'mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-2',
          compact &&
            'max-sm:-mx-4 max-sm:mt-6 max-sm:flex-nowrap max-sm:justify-start max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:px-4 max-sm:[mask-image:linear-gradient(to_right,black_85%,transparent)] max-sm:[scrollbar-width:none]',
        )}
      >
        {items.map((item) => {
          const inner = (
            <>
              <span className="size-1.5 rounded-full bg-accent" />
              {item.label}
            </>
          )
          return (
            <li
              key={item.id}
              data-division={item.division}
              className="shrink-0"
            >
              {item.href ? (
                <a
                  href={item.href}
                  className={cn(
                    chip,
                    'transition-colors hover:border-white/40 hover:bg-white/10',
                  )}
                >
                  {inner}
                </a>
              ) : (
                <span className={chip}>{inner}</span>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
