import { useState } from 'react'
import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { QueryState } from '#/components/common/query-state'
import { Reveal } from '#/components/common/reveal'
import { SectionHeading } from '#/components/common/section-heading'
import { WorkPanel } from '#/components/home/work-panel'
import { workCopy } from '#/content/hub'
import { useClientsQuery } from '#/hooks/queries/clients.query'
import { usePartnersQuery } from '#/hooks/queries/partners.query'

export function WorkSection() {
  const query = useClientsQuery()
  const { data: partners = [] } = usePartnersQuery()
  const [activeId, setActiveId] = useState<string>()

  return (
    <section id="work" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={workCopy.eyebrow}
            title={workCopy.title}
            body={workCopy.body}
            align="left"
          />
          <ButtonLink {...workCopy.cta} className="shrink-0" />
        </div>
        <QueryState
          query={query}
          isEmpty={(clients) => !clients.some((client) => client.image)}
          loading={
            <div className="h-[32rem] animate-pulse rounded-3xl bg-surface" />
          }
        >
          {(clients) => {
            // Only projects with a photo make the showcase; the rest live in the partner strip.
            const projects = clients.filter((client) => client.image)
            const current = activeId ?? projects.at(0)?.id
            return (
              <Reveal>
                <div
                  aria-label={workCopy.label}
                  role="group"
                  className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:h-[34rem] lg:overflow-visible lg:px-0 lg:pb-0"
                >
                  {projects.map((client, index) => (
                    <WorkPanel
                      key={client.id}
                      client={client}
                      logo={
                        partners.find(
                          (partner) => partner.id === client.partnerId,
                        )?.logo
                      }
                      index={index}
                      active={client.id === current}
                      onActivate={() => setActiveId(client.id)}
                    />
                  ))}
                </div>
              </Reveal>
            )
          }}
        </QueryState>
      </Container>
    </section>
  )
}
