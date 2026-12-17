import { useEffect, useState } from 'react'
import { Icon } from '#/components/common/icon'
import { TESTIMONIAL_INTERVAL_MS } from '#/constants'
import { testimonialsCopy } from '#/content/hub'
import { useAutoplay } from '#/hooks/use-autoplay'
import { useInView } from '#/hooks/use-in-view'
import { cn } from '#/lib/utils'
import type { Testimonial } from '#/types'

// All slides share one grid cell, so the box keeps the tallest quote's height and never jumps.
export function TestimonialSlider({
  testimonials,
}: {
  testimonials: Array<Testimonial>
}) {
  const count = testimonials.length
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [previous, setPrevious] = useState<number | null>(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [stillMotion, setStillMotion] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { ref, inView } = useInView<HTMLDivElement>(0.3)

  useEffect(() => {
    setStillMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const goTo = (next: number, dir: 1 | -1) => {
    setPrevious(index)
    setDirection(dir)
    setIndex((next + count) % count)
  }

  // Hover or keyboard focus holds the slide so a quote can be read in full.
  const paused =
    count < 2 || hovered || focused || stillMotion || hidden || !inView
  useAutoplay(() => goTo(index + 1, 1), TESTIMONIAL_INTERVAL_MS, index, paused)

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={testimonialsCopy.label}
      // Only a real mouse or keyboard focus pauses; taps on phones keep the slider moving.
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false)
      }}
      className="mx-auto flex w-full max-w-2xl flex-col items-center text-center"
    >
      <div
        className="flex gap-1 text-brand"
        role="img"
        aria-label={testimonialsCopy.rating}
      >
        {[0, 1, 2, 3, 4].map((star) => (
          <Icon key={star} name="star" className="size-4 fill-current" />
        ))}
      </div>

      <div
        aria-live={paused ? 'polite' : 'off'}
        className="mt-6 grid w-full overflow-hidden"
      >
        {testimonials.map((item, slide) => {
          const active = slide === index
          // Outgoing slide leaves against the direction of travel; the rest wait on the incoming side.
          const offset = slide === previous ? -direction : direction
          return (
            <figure
              key={item.id}
              aria-roledescription="slide"
              aria-label={`${slide + 1} / ${count}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                'col-start-1 row-start-1 flex flex-col items-center transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(.2,.9,.2,1)] motion-reduce:transition-none',
                active ? 'opacity-100 blur-0' : 'opacity-0 blur-sm',
              )}
              style={{
                transform: active ? 'none' : `translateX(${offset * 48}px)`,
              }}
            >
              <blockquote className="font-display text-2xl leading-snug text-balance sm:text-3xl">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-surface">
                  <Icon name="user" className="size-4 text-muted-foreground" />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-semibold">
                    {item.author}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {item.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          )
        })}
      </div>

      {count > 1 && (
        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            onClick={() => goTo(index - 1, -1)}
            aria-label={testimonialsCopy.previous}
            className="grid size-9 place-items-center rounded-full border border-border transition-colors hover:bg-muted"
          >
            <Icon name="chevron-left" className="size-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {testimonials.map((item, dot) => {
              const active = dot === index
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(dot, dot > index ? 1 : -1)}
                  aria-label={`${testimonialsCopy.goTo} ${dot + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'relative h-1.5 overflow-hidden rounded-full bg-border transition-[width] duration-500',
                    active ? 'w-8' : 'w-1.5 hover:bg-muted-foreground/40',
                  )}
                >
                  {active && (
                    <span
                      key={index}
                      className="absolute inset-y-0 left-0 rounded-full bg-foreground"
                      style={{
                        width: paused ? '100%' : undefined,
                        animation: paused
                          ? undefined
                          : `progress-fill ${TESTIMONIAL_INTERVAL_MS}ms linear forwards`,
                      }}
                    />
                  )}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => goTo(index + 1, 1)}
            aria-label={testimonialsCopy.next}
            className="grid size-9 place-items-center rounded-full border border-border transition-colors hover:bg-muted"
          >
            <Icon name="chevron-right" className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}
