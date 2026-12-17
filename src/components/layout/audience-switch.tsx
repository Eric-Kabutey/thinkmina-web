import { Link, useLocation } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import type { AudienceSwitchContent } from '#/content/layout'
import { cn } from '#/lib/utils'

// Two-page switch (after norexgambia.com): real links, active by path; the header stays
// mounted between the pages, so the thumb slides with a CSS transition.
export function AudienceSwitch({
  audiences,
  clear,
  onNavigate,
  className,
}: {
  audiences: AudienceSwitchContent
  clear?: boolean
  onNavigate?: () => void
  className?: string
}) {
  const { pathname } = useLocation()
  const activeIndex = Math.max(
    0,
    audiences.options.findIndex((option) => pathname.startsWith(option.href)),
  )

  return (
    <nav
      aria-label={audiences.label}
      className={cn(
        'relative grid h-9 grid-cols-2 items-center rounded-full border p-0.5 text-xs font-medium',
        clear
          ? 'border-white/25 bg-white/10 backdrop-blur'
          : 'border-border bg-card',
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-accent-ink transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {audiences.options.map((option, index) => {
        const active = index === activeIndex
        return (
          <Link
            key={option.id}
            to={option.href as LinkProps['to']}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'relative z-10 flex h-full items-center justify-center rounded-full px-3.5 whitespace-nowrap transition-colors',
              active
                ? 'text-white'
                : clear
                  ? 'text-white/75 hover:text-white'
                  : 'text-foreground/70 hover:text-foreground',
            )}
          >
            {option.label}
          </Link>
        )
      })}
    </nav>
  )
}
