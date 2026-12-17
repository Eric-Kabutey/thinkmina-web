import type { ReactNode } from 'react'

// Glass pill with a pulsing accent dot, used at the top of every dark hero.
export function HeroBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-medium backdrop-blur">
      <span className="relative grid size-2 place-items-center">
        <span className="motion-pause absolute size-2 rounded-full bg-accent [animation:pin-pulse_1.8s_ease-out_infinite]" />
        <span className="size-2 rounded-full bg-accent" />
      </span>
      {children}
    </span>
  )
}
