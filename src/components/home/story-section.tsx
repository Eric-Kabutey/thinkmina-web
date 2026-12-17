import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { SectionHeading } from '#/components/common/section-heading'
import { CeoPortrait } from '#/components/home/ceo-portrait'
import { CeoQuote } from '#/components/home/ceo-quote'
import { storyCopy } from '#/content/hub'
import { useLeadersQuery } from '#/hooks/queries/leaders.query'

export function StorySection() {
  const { data: leaders = [] } = useLeadersQuery()
  const ceo = leaders.at(0)

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {ceo && (
          <Reveal>
            <CeoPortrait leader={ceo} />
          </Reveal>
        )}
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow={storyCopy.eyebrow}
            title={storyCopy.title}
            align="left"
          />
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
            {storyCopy.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6">
            {storyCopy.stats.map((stat) => (
              <div key={stat.id} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="font-display text-4xl font-normal tracking-tight">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          {ceo && (
            <Reveal delay={0.1}>
              <CeoQuote leader={ceo} />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  )
}
