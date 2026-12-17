import { cn } from '#/lib/utils'
import type { OrbitBadge } from '#/types'
import type { CSSProperties } from 'react'

interface OrbitRingProps {
  badges: Array<OrbitBadge>
  duration: number
  reverse?: boolean
  active: boolean
  className?: string
}

// The ring spins; every badge spins back at the same rate so its label stays level.
export function OrbitRing({
  badges,
  duration,
  reverse,
  active,
  className,
}: OrbitRingProps) {
  const spin: CSSProperties = {
    animationName: 'orbit-spin',
    animationDuration: `${duration}s`,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    animationDirection: reverse ? 'reverse' : 'normal',
    animationPlayState: active ? 'running' : 'paused',
  }

  return (
    <div
      className={cn(
        'motion-pause absolute aspect-square rounded-full border-2 border-foreground/15',
        className,
      )}
      style={spin}
    >
      {badges.map((badge, index) => {
        const angle = ((-90 + (index * 360) / badges.length) * Math.PI) / 180
        return (
          <div
            key={badge.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${50 + Math.cos(angle) * 50}%`,
              top: `${50 + Math.sin(angle) * 50}%`,
            }}
          >
            <div
              className="motion-pause"
              style={{ ...spin, animationName: 'orbit-spin-reverse' }}
            >
              <span
                data-division={badge.division}
                className="flex items-center gap-1 rounded-full border border-foreground/10 bg-card/95 px-2 py-0.5 text-[10px] whitespace-nowrap shadow-soft backdrop-blur sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-sm"
                style={{
                  opacity: active ? undefined : 0,
                  animation: active
                    ? `badge-reveal 500ms cubic-bezier(.2,.9,.2,1) ${index * 0.12}s both`
                    : undefined,
                }}
              >
                <span className="size-1.5 shrink-0 rounded-full bg-accent sm:size-2" />
                {badge.label}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
