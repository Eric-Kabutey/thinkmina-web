import { Icon } from '#/components/common/icon'
import { cn } from '#/lib/utils'

export function CarouselArrow({
  direction,
  label,
  disabled,
  tone = 'dark',
  onClick,
  className,
}: {
  direction: 'left' | 'right'
  label: string
  disabled?: boolean
  tone?: 'dark' | 'light'
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'grid size-10 place-items-center rounded-full border transition-colors disabled:opacity-30',
        tone === 'dark'
          ? 'border-border bg-card text-foreground hover:bg-muted'
          : 'border-white/20 bg-white/5 text-white hover:bg-white/10',
        className,
      )}
    >
      <Icon
        name="arrow-right"
        className={cn('size-4', direction === 'left' && 'rotate-180')}
      />
    </button>
  )
}
