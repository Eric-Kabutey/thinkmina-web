import { Container } from '#/components/common/container'
import { Icon } from '#/components/common/icon'
import { QueryState } from '#/components/common/query-state'
import { Reveal } from '#/components/common/reveal'
import { SectionHeading } from '#/components/common/section-heading'
import { useCapabilitiesQuery } from '#/hooks/queries/capabilities.query'
import type { DivisionSlug, ServicesIndexGroup } from '#/types'

interface ServicesIndexProps {
  slug: DivisionSlug
  groups: Array<ServicesIndexGroup>
  eyebrow: string
  title: string
  titleEnd?: string
  body?: string
}

// Numbered "What we do" index under a division hero; each row jumps to the section that details it.
export function ServicesIndex({
  slug,
  groups,
  ...heading
}: ServicesIndexProps) {
  const query = useCapabilitiesQuery(slug)

  return (
    <section id="what-we-do" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading {...heading} align="left" />
        </div>
        <QueryState
          query={query}
          isEmpty={(items) => items.length === 0}
          loading={
            <div className="flex flex-col gap-3">
              {[0, 1, 2, 3].map((key) => (
                <div
                  key={key}
                  className="h-20 animate-pulse rounded-2xl bg-surface"
                />
              ))}
            </div>
          }
        >
          {(all) => {
            let number = 0
            return (
              <div className="flex flex-col gap-10">
                {groups.map((entry) => {
                  const items = entry.group
                    ? all.filter((item) => item.group === entry.group)
                    : all
                  return (
                    <div key={entry.group ?? 'all'}>
                      {entry.label && (
                        <p className="mb-3 text-sm font-medium text-muted-foreground">
                          {entry.label}
                        </p>
                      )}
                      <ol className="border-t border-border">
                        {items.map((item, index) => {
                          number += 1
                          return (
                            <li key={item.id}>
                              <Reveal delay={index * 0.08}>
                                <a
                                  href={entry.href}
                                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-border py-5 sm:grid-cols-[2.5rem_auto_1fr_auto] sm:gap-6 sm:py-6"
                                >
                                  <span className="font-display text-sm text-accent-ink tabular-nums max-sm:hidden">
                                    {String(number).padStart(2, '0')}
                                  </span>
                                  <span className="grid size-11 place-items-center rounded-full bg-accent-soft text-accent-ink transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                                    <Icon name={item.icon} className="size-5" />
                                  </span>
                                  <span className="font-display text-xl leading-snug tracking-tight text-balance sm:text-2xl">
                                    {item.title}
                                  </span>
                                  <Icon
                                    name="arrow-up-right"
                                    className="size-5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                                  />
                                </a>
                              </Reveal>
                            </li>
                          )
                        })}
                      </ol>
                    </div>
                  )
                })}
              </div>
            )
          }}
        </QueryState>
      </Container>
    </section>
  )
}
