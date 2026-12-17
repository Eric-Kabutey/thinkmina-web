import { Container } from '#/components/common/container'
import { QueryState } from '#/components/common/query-state'
import { SectionHeading } from '#/components/common/section-heading'
import { DivisionCard } from '#/components/home/division-card'
import { Reveal } from '#/components/common/reveal'
import { divisionsCopy } from '#/content/hub'
import { useDivisionsQuery } from '#/hooks/queries/divisions.query'

export function DivisionsSection() {
  const query = useDivisionsQuery()

  return (
    <section id="divisions" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading {...divisionsCopy} />
        <QueryState
          query={query}
          isEmpty={(divisions) => divisions.length === 0}
          loading={
            <div className="grid gap-3 md:grid-cols-2">
              {[0, 1, 2, 3].map((key) => (
                <div
                  key={key}
                  className="h-[28rem] animate-pulse rounded-3xl bg-surface"
                />
              ))}
            </div>
          }
        >
          {(divisions) => (
            <div className="grid gap-3 md:grid-cols-2">
              {divisions.map((division, index) => (
                <Reveal key={division.id} delay={(index % 2) * 0.12}>
                  <DivisionCard division={division} />
                </Reveal>
              ))}
            </div>
          )}
        </QueryState>
      </Container>
    </section>
  )
}
