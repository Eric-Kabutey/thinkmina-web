import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { SectionHeading } from '#/components/common/section-heading'
import { ecosystemChainCopy } from '#/content/hub'
import { useDivisionsQuery } from '#/hooks/queries/divisions.query'
import { useSectorsQuery } from '#/hooks/queries/sectors.query'

export function EcosystemChain() {
  const { data: divisions = [] } = useDivisionsQuery()
  const { data: sectors = [] } = useSectorsQuery()
  const { eyebrow, title, body, steps, sectorsTitle } = ecosystemChainCopy

  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          body={body}
          align="left"
        />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {divisions.map((division, index) => (
            <li key={division.id} data-division={division.slug}>
              <Reveal delay={index * 0.1} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-3xl bg-surface p-6">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="size-2 rounded-full bg-accent" />
                    {division.shortName}
                  </span>
                  <span className="font-display text-3xl font-medium tracking-tight">
                    {steps[division.slug].title}
                  </span>
                  <span className="text-[15px] leading-relaxed text-muted-foreground">
                    {steps[division.slug].body}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        {sectors.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium">{sectorsTitle}</span>
            {sectors.map((sector) => (
              <span
                key={sector.id}
                className="rounded-full border border-border bg-muted px-4 py-1.5 text-sm"
              >
                {sector.name}
              </span>
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}
