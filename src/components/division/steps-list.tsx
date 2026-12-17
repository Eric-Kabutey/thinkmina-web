import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { SectionHeading } from '#/components/common/section-heading'
import type { TitledItem } from '#/types'

interface StepsListProps {
  id: string
  eyebrow: string
  title: string
  body?: string
  steps: Array<TitledItem>
}

export function StepsList({ id, steps, ...heading }: StepsListProps) {
  return (
    <section id={id} className="scroll-mt-20 bg-muted py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading {...heading} align="left" />
        <ol className="grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.id}>
              <Reveal delay={index * 0.12} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-3xl bg-card p-7">
                  <span className="font-display text-5xl font-light text-accent-ink">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-2xl font-medium tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
