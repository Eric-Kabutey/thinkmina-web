import { cn } from '#/lib/utils'
import type { ButtonLink as ButtonLinkProps } from '#/types'

const variants: Record<ButtonLinkProps['variant'], string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/85',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/70',
  light: 'bg-card text-foreground hover:bg-card/85',
  'outline-light':
    'border border-white/30 text-white hover:bg-white/10 focus-visible:outline-white',
}

export function ButtonLink({
  label,
  href,
  variant,
  className,
}: Omit<ButtonLinkProps, 'id'> & { className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
        variants[variant],
        className,
      )}
    >
      {label}
    </a>
  )
}
