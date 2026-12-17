import { SITE } from '#/constants/site'
import { cn } from '#/lib/utils'

// Think Mina's own stacked logo. "light" is the original (white lettering) for dark
// backgrounds; "dark" swaps the lettering to brand black for light ones.
const logos = {
  light: '/brand/think-mina-logo-light.webp',
  dark: '/brand/think-mina-logo-dark.webp',
}

export function BrandMark({
  pill,
  tone = 'dark',
  className,
}: {
  pill?: string
  tone?: keyof typeof logos
  className?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <img
        src={logos[tone]}
        alt={SITE.name}
        width={169}
        height={87}
        className="h-11 w-auto"
      />
      {pill && (
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-ink">
          {pill}
        </span>
      )}
    </span>
  )
}
