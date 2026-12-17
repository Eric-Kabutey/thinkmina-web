import { useState } from 'react'
import { Container } from '#/components/common/container'
import { QueryState } from '#/components/common/query-state'
import { Reveal } from '#/components/common/reveal'
import { SectionHeading } from '#/components/common/section-heading'
import { PricingCard } from '#/components/home/pricing-card'
import { PricingTabs } from '#/components/home/pricing-tabs'
import { pricingCopy } from '#/content/hub'
import { useDivisionsQuery } from '#/hooks/queries/divisions.query'
import { useOfficeQuery } from '#/hooks/queries/office.query'
import { usePricingQuery } from '#/hooks/queries/pricing.query'
import { whatsappHref } from '#/lib/inquiry-message'
import type { DivisionSlug } from '#/types'

export function PricingSection() {
  const query = usePricingQuery()
  const { data: divisions = [] } = useDivisionsQuery()
  const { data: office } = useOfficeQuery()
  const [active, setActive] = useState<DivisionSlug>('agency')
  const division = divisions.find((item) => item.slug === active)

  // Media quotes go to the media desk; everything else to the general line.
  const line =
    office?.phones.find((phone) => phone.id === active) ?? office?.phones.at(0)

  function quoteHref(packageName: string) {
    const text = `${pricingCopy.message} ${packageName} package (${division?.name ?? ''}).`
    return line ? whatsappHref(line.whatsapp, text) : pricingCopy.noteLink.href
  }

  return (
    <section id="pricing" className="scroll-mt-20 bg-surface py-20 sm:py-28">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={pricingCopy.eyebrow}
          title={pricingCopy.title}
          body={pricingCopy.body}
        />
        <PricingTabs
          divisions={divisions}
          active={active}
          onChange={setActive}
        />
        <QueryState
          query={query}
          isEmpty={(items) => items.length === 0}
          loading={
            <div className="h-[32rem] animate-pulse rounded-3xl bg-muted" />
          }
        >
          {(items) => (
            <div
              id="pricing-panel"
              role="tabpanel"
              aria-labelledby={`pricing-tab-${active}`}
              data-division={active}
              className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0"
            >
              {items
                .filter((item) => item.division === active)
                .map((item, index) => (
                  <Reveal
                    key={item.id}
                    delay={index * 0.08}
                    className="w-[85%] shrink-0 snap-start sm:w-[60%] md:w-auto"
                  >
                    <PricingCard item={item} quoteHref={quoteHref(item.name)} />
                  </Reveal>
                ))}
            </div>
          )}
        </QueryState>
        <p className="text-center text-sm text-muted-foreground">
          {pricingCopy.note}{' '}
          <a
            href={pricingCopy.noteLink.href}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {pricingCopy.noteLink.label}
          </a>
        </p>
      </Container>
    </section>
  )
}
