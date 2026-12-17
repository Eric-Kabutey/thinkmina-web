import { Container } from '#/components/common/container'
import { Photo } from '#/components/common/photo'
import { QueryState } from '#/components/common/query-state'
import { Reveal } from '#/components/common/reveal'
import { StrategyPanel } from '#/components/agency/strategy-panel'
import { useCapabilitiesQuery } from '#/hooks/queries/capabilities.query'

// Brand-lab's services: a sticky dark panel on the left while the service cards scroll past.
export function ServiceShowcase() {
  const query = useCapabilitiesQuery('agency')

  return (
    <section className="py-10 sm:py-14">
      <Container className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6">
        <div className="lg:relative">
          <StrategyPanel className="lg:sticky lg:top-24" />
        </div>
        <div className="flex flex-col gap-4">
          <QueryState query={query} isEmpty={(items) => items.length === 0}>
            {(items) =>
              items.map((service) => (
                <Reveal key={service.id}>
                  <article className="flex items-center gap-4 rounded-3xl border border-border bg-card p-4 sm:gap-6 sm:p-5">
                    {service.image && (
                      <div className="size-20 shrink-0 overflow-hidden rounded-2xl sm:size-28">
                        <Photo image={service.image} />
                      </div>
                    )}
                    <div>
                      <h3 className="text-base font-medium tracking-tight sm:text-lg">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {service.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))
            }
          </QueryState>
        </div>
      </Container>
    </section>
  )
}
