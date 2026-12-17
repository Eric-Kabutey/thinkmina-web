import { Container } from '#/components/common/container'
import { Photo } from '#/components/common/photo'
import { Reveal } from '#/components/common/reveal'
import { CarouselArrow } from '#/components/agency/carousel-arrow'
import { CarouselBars } from '#/components/agency/carousel-bars'
import { agencyBeliefSlides } from '#/content/agency'
import { useSnapCarousel } from '#/hooks/use-snap-carousel'
import { cn } from '#/lib/utils'

// Brand-lab's features carousel: the centred card is full size, its neighbours peek in smaller.
export function BeliefCarousel() {
  const { slides, example, label, previous, next, goTo } = agencyBeliefSlides
  const carousel = useSnapCarousel<HTMLUListElement>('center')

  return (
    <section aria-label={label} className="py-10 sm:py-14">
      <ul
        ref={carousel.ref}
        className="relative flex snap-x snap-mandatory items-center overflow-x-auto px-4 [scrollbar-width:none] sm:px-[12%] lg:px-[22%]"
      >
        {slides.map((slide, index) => {
          const active = index === carousel.index
          return (
            <li
              key={slide.id}
              className="w-full shrink-0 snap-center px-1.5 sm:w-[76%] lg:w-[56%]"
            >
              <article
                className={cn(
                  'flex flex-col gap-5 rounded-3xl border border-border bg-card p-4 transition-[scale,opacity] duration-300 sm:flex-row sm:items-center sm:gap-8 sm:p-6',
                  !active && 'scale-95 opacity-50',
                )}
              >
                <div className="aspect-4/3 overflow-hidden rounded-2xl sm:aspect-square sm:w-44 sm:shrink-0">
                  <Photo image={slide.image} />
                </div>
                <div className="flex flex-col items-start gap-2 px-1 pb-1 sm:px-0 sm:pb-0">
                  <h3 className="text-xl font-medium tracking-tight">
                    {slide.title}
                  </h3>
                  {slide.points.map((point) => (
                    <p key={point} className="text-sm text-muted-foreground">
                      {point}
                    </p>
                  ))}
                  <a
                    href={example.href}
                    tabIndex={active ? 0 : -1}
                    className="mt-2 rounded-full border border-border px-4 py-1.5 text-sm transition-colors hover:bg-muted"
                  >
                    {example.label}
                  </a>
                </div>
              </article>
            </li>
          )
        })}
      </ul>
      <Reveal>
        <Container className="mt-8 flex items-center justify-center gap-5">
          <CarouselArrow
            direction="left"
            label={previous}
            disabled={!carousel.canPrev}
            onClick={carousel.prev}
          />
          <CarouselBars
            count={slides.length}
            index={carousel.index}
            label={goTo}
            onSelect={carousel.scrollTo}
          />
          <CarouselArrow
            direction="right"
            label={next}
            disabled={!carousel.canNext}
            onClick={carousel.next}
          />
        </Container>
      </Reveal>
    </section>
  )
}
