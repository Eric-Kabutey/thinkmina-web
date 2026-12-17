import { cn } from '#/lib/utils'
import type { Partner } from '#/types'

// Same visual weight for every logo: scale to a fixed area, then cap the width and height.
const TARGET_AREA = 4800
const MAX_WIDTH = 150
const MAX_HEIGHT = 64

export function PartnerLogo({
  partner,
  hidden,
  className,
}: {
  partner: Partner
  hidden?: boolean
  className?: string
}) {
  const ratio = partner.logo.width / partner.logo.height
  let height = Math.sqrt(TARGET_AREA / ratio)
  let width = height * ratio
  if (width > MAX_WIDTH) {
    width = MAX_WIDTH
    height = width / ratio
  }
  if (height > MAX_HEIGHT) {
    height = MAX_HEIGHT
    width = height * ratio
  }

  return (
    <li
      aria-hidden={hidden || undefined}
      className={cn(
        'grid h-24 w-44 shrink-0 place-items-center rounded-2xl border border-border bg-card px-5 transition-colors hover:border-brand sm:h-28 sm:w-52',
        className,
      )}
    >
      <img
        src={partner.logo.src}
        alt={hidden ? '' : partner.logo.alt}
        width={Math.round(width)}
        height={Math.round(height)}
        loading="lazy"
        decoding="async"
        style={{ width: Math.round(width), height: Math.round(height) }}
        className="object-contain"
      />
    </li>
  )
}
