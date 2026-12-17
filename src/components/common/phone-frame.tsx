import { cn } from '#/lib/utils'
import type { ReactNode } from 'react'

// A phone cut off at the bottom, as in the reference shots; the parent clips it.
export function PhoneFrame({
  time,
  className,
  children,
}: {
  time: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'rounded-t-[2.25rem] border-[6px] border-b-0 border-foreground bg-card px-4 pt-3 shadow-soft',
        className,
      )}
    >
      <div className="relative mb-3 flex items-center justify-between text-[10px] font-semibold">
        <span>{time}</span>
        <span className="absolute left-1/2 h-4 w-16 -translate-x-1/2 rounded-full bg-foreground" />
        <span className="flex gap-0.5">
          <span className="h-2 w-1 rounded-sm bg-foreground" />
          <span className="h-2 w-1 rounded-sm bg-foreground" />
          <span className="h-2 w-1 rounded-sm bg-foreground/30" />
        </span>
      </div>
      {children}
    </div>
  )
}
