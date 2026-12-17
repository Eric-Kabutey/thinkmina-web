import { useInView } from '#/hooks/use-in-view'
import { cn } from '#/lib/utils'
import type { CSSProperties, ReactNode } from 'react'

// Fades content up as it enters the viewport and back out as it leaves (brand-lab's ScrollReveal).
export function Reveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number
  className?: string
  children: ReactNode
}) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      data-visible={inView || undefined}
      style={{ '--reveal-delay': `${delay}s` } as CSSProperties}
      className={cn('reveal', className)}
    >
      {children}
    </div>
  )
}
