import { cn } from '#/lib/utils'
import type { ReactNode } from 'react'

// Brand-lab's section pill, kept neutral: white with a small accent dot.
export function SectionTag({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <p
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1 text-sm',
        tone === 'light'
          ? 'border-border bg-card text-foreground'
          : 'border-white/15 bg-white/5 text-white/85',
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  )
}
