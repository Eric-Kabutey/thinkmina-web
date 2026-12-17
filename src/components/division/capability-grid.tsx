import { Container } from '#/components/common/container'
import { QueryState } from '#/components/common/query-state'
import { SectionHeading } from '#/components/common/section-heading'
import { CapabilityCard } from '#/components/division/capability-card'
import { Reveal } from '#/components/common/reveal'
import { useCapabilitiesQuery } from '#/hooks/queries/capabilities.query'
import { cn } from '#/lib/utils'
import type { Capability, DivisionSlug } from '#/types'

interface CapabilityGridProps {
  slug: DivisionSlug
  // Academy pages show one pathway each.
  group?: Capability['group']
  id?: string
  eyebrow: string
  title: string
  titleEnd?: string
  body?: string
}

export function CapabilityGrid({
  slug,
  group,
  id = 'services',
  ...heading
}: CapabilityGridProps) {
  const query = useCapabilitiesQuery(slug)

  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading {...heading} />
        <QueryState
          query={query}
          isEmpty={(items) => items.length === 0}
          loading={
            <div className="grid gap-3 md:grid-cols-2">
              {[0, 1, 2, 3].map((key) => (
                <div
                  key={key}
                  className="h-56 animate-pulse rounded-3xl bg-surface"
                />
              ))}
            </div>
          }
        >
          {(all) => {
            const items = group
              ? all.filter((item) => item.group === group)
              : all
            return (
              <div
                className={cn(
                  'grid gap-3 md:grid-cols-2',
                  items.length === 3 && 'lg:grid-cols-3',
                )}
              >
                {items.map((capability, index) => (
                  <Reveal key={capability.id} delay={(index % 2) * 0.12}>
                    <CapabilityCard capability={capability} />
                  </Reveal>
                ))}
              </div>
            )
          }}
        </QueryState>
      </Container>
    </section>
  )
}
