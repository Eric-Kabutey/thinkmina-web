import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { QueryState } from '#/components/common/query-state'
import { SectionHeading } from '#/components/common/section-heading'
import { TestimonialSlider } from '#/components/home/testimonial-slider'
import { testimonialsCopy } from '#/content/hub'
import { useTestimonialsQuery } from '#/hooks/queries/testimonials.query'

export function TestimonialsSection() {
  const query = useTestimonialsQuery()

  return (
    <section id="testimonials" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading
          eyebrow={testimonialsCopy.eyebrow}
          title={testimonialsCopy.title}
        />
        <QueryState
          query={query}
          isEmpty={(items) => items.length === 0}
          loading={
            <div className="h-48 w-full max-w-2xl animate-pulse rounded-3xl bg-muted" />
          }
        >
          {(items) => (
            <Reveal className="w-full">
              <TestimonialSlider testimonials={items} />
            </Reveal>
          )}
        </QueryState>
      </Container>
    </section>
  )
}
