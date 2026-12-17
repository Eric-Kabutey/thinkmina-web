import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { CarouselArrow } from '#/components/agency/carousel-arrow'
import { agencyProcess } from '#/content/agency'
import { useSnapCarousel } from '#/hooks/use-snap-carousel'

// Brand-lab's process row: numbered cards on a timeline, sliding on smaller screens.
export function ProcessCarousel() {
  const { steps, label, previous, next } = agencyProcess
  const carousel = useSnapCarousel<HTMLOListElement>('start')
  const scrollable = carousel.canPrev || carousel.canNext

  return (
    <section aria-label={label} className="py-10 sm:py-14">
      <Container>
        <ol
          ref={carousel.ref}
          className="relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
        >
          {steps.map((step, index) => (
            <li
              key={step.id}
              className="w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-auto"
            >
              <Reveal delay={index * 0.08} className="h-full">
                <div className="flex h-full flex-col gap-8 rounded-3xl border border-border bg-card p-5">
                  <span className="text-sm font-medium text-accent-ink tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="mt-auto flex flex-col gap-1.5">
                    <h3 className="text-lg font-medium tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        {scrollable && (
          <div className="mt-6 flex justify-center gap-3 lg:hidden">
            <CarouselArrow
              direction="left"
              label={previous}
              disabled={!carousel.canPrev}
              onClick={carousel.prev}
            />
            <CarouselArrow
              direction="right"
              label={next}
              disabled={!carousel.canNext}
              onClick={carousel.next}
            />
          </div>
        )}
      </Container>
    </section>
  )
}
