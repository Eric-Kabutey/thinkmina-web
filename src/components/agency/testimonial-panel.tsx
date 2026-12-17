import { Container } from '#/components/common/container'
import { Icon } from '#/components/common/icon'
import { QueryState } from '#/components/common/query-state'
import { Reveal } from '#/components/common/reveal'
import { CarouselArrow } from '#/components/agency/carousel-arrow'
import { CarouselBars } from '#/components/agency/carousel-bars'
import { SectionTag } from '#/components/agency/section-tag'
import { agencyTestimonialsCopy } from '#/content/agency'
import { useTestimonialsQuery } from '#/hooks/queries/testimonials.query'
import { useSnapCarousel } from '#/hooks/use-snap-carousel'

// Brand-lab's testimonials: one large quote at a time inside a dark rounded panel.
export function TestimonialPanel() {
  const query = useTestimonialsQuery()
  const carousel = useSnapCarousel<HTMLUListElement>('start')
  const copy = agencyTestimonialsCopy

  return (
    <section aria-label={copy.label} className="py-10 sm:py-14">
      <Container>
        <div className="relative flex flex-col gap-6 rounded-3xl bg-cinema px-5 py-10 text-white sm:p-12">
          <Reveal className="flex justify-center">
            <SectionTag tone="dark">{copy.tag}</SectionTag>
          </Reveal>
          <QueryState
            query={query}
            isEmpty={(items) => items.length === 0}
            loading={
              <div className="h-56 animate-pulse rounded-xl bg-white/5" />
            }
          >
            {(items) => (
              <>
                <ul
                  ref={carousel.ref}
                  className="relative flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:mx-16"
                >
                  {items.map((item) => (
                    <li key={item.id} className="w-full shrink-0 snap-start">
                      <figure className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
                        <Icon
                          name="quote"
                          className="size-6 rotate-180 fill-current text-accent"
                        />
                        <blockquote className="text-lg leading-relaxed font-light sm:text-xl">
                          “{item.quote}”
                        </blockquote>
                        <figcaption className="mt-2 text-sm">
                          <span className="block font-medium">
                            {item.author}
                          </span>
                          <span className="block text-white/55">
                            {item.role}
                          </span>
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
                <CarouselArrow
                  direction="left"
                  label={copy.previous}
                  tone="light"
                  disabled={!carousel.canPrev}
                  onClick={carousel.prev}
                  className="absolute top-1/2 left-6 hidden -translate-y-1/2 md:grid"
                />
                <CarouselArrow
                  direction="right"
                  label={copy.next}
                  tone="light"
                  disabled={!carousel.canNext}
                  onClick={carousel.next}
                  className="absolute top-1/2 right-6 hidden -translate-y-1/2 md:grid"
                />
                <div className="mt-2">
                  <CarouselBars
                    count={items.length}
                    index={carousel.index}
                    label={copy.goTo}
                    tone="light"
                    onSelect={carousel.scrollTo}
                  />
                </div>
              </>
            )}
          </QueryState>
        </div>
      </Container>
    </section>
  )
}
