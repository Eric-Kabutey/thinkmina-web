import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { SectionHeading } from '#/components/common/section-heading'
import { cn } from '#/lib/utils'
import type { TitledItem } from '#/types'

interface StepsListProps {
  id: string
  eyebrow: string
  title: string
  body?: string
  steps: Array<TitledItem>
  // Off when it sits next to another grey section.
  muted?: boolean
}

export function StepsList({
  id,
  steps,
  muted = true,
  ...heading
}: StepsListProps) {
  return (
    <section
      id={id}
      className={cn('scroll-mt-20 py-20 sm:py-28', muted && 'bg-muted')}
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading {...heading} align="left" />
        <ol className="grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.id}>
              <Reveal delay={index * 0.12} className="h-full">
                <div
                  className={cn(
                    'flex h-full flex-col gap-3 rounded-3xl p-7',
                    muted ? 'bg-card' : 'bg-muted',
                  )}
                >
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
