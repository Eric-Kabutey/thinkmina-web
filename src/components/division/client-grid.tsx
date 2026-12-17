import { Container } from '#/components/common/container'
import { QueryState } from '#/components/common/query-state'
import { SectionHeading } from '#/components/common/section-heading'
import { ClientCard } from '#/components/division/client-card'
import { Reveal } from '#/components/common/reveal'
import { useClientsQuery } from '#/hooks/queries/clients.query'

interface ClientGridProps {
  id: string
  eyebrow: string
  title: string
  body?: string
}

export function ClientGrid({ id, ...heading }: ClientGridProps) {
  const query = useClientsQuery()

  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col gap-10">
        <SectionHeading {...heading} />
        <QueryState
          query={query}
          isEmpty={(clients) => clients.length === 0}
          loading={
            <div className="h-32 animate-pulse rounded-3xl bg-surface" />
          }
        >
          {(clients) => (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {clients.map((client, index) => (
                <li key={client.id}>
                  <Reveal delay={index * 0.1} className="h-full">
                    <ClientCard client={client} />
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </QueryState>
      </Container>
    </section>
  )
}
