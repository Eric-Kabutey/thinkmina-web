import { Container } from '#/components/common/container'
import { QueryState } from '#/components/common/query-state'
import { Reveal } from '#/components/common/reveal'
import { PartnerLogo } from '#/components/home/partner-logo'
import { partnersCopy } from '#/content/hub'
import { usePartnersQuery } from '#/hooks/queries/partners.query'
import type { CSSProperties } from 'react'
import type { Partner } from '#/types'

// One drifting row of logos; the second copy is decorative and hidden from screen readers.
function MarqueeRow({
  partners,
  reverse,
  duration,
}: {
  partners: Array<Partner>
  reverse?: boolean
  duration: number
}) {
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul
        className="marquee-track flex w-max gap-3"
        style={
          {
            '--marquee-duration': `${duration}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
          } as CSSProperties
        }
      >
        {partners.map((partner) => (
          <PartnerLogo key={partner.id} partner={partner} />
        ))}
        {partners.map((partner) => (
          <PartnerLogo
            key={`${partner.id}-clone`}
            partner={partner}
            hidden
            className="marquee-clone"
          />
        ))}
      </ul>
    </div>
  )
}

export function PartnersStrip() {
  const query = usePartnersQuery()

  return (
    <section id="clients" className="scroll-mt-20 py-20 sm:py-24">
      <Container className="flex flex-col items-center gap-4 text-center">
        <Reveal>
          <h2 className="font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            {partnersCopy.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            {partnersCopy.body}
          </p>
        </Reveal>
      </Container>
      <div className="mt-12 flex flex-col gap-3">
        <QueryState
          query={query}
          isEmpty={(partners) => partners.length === 0}
          loading={
            <Container>
              <div className="h-56 animate-pulse rounded-3xl bg-muted" />
            </Container>
          }
        >
          {(partners) => {
            const half = Math.ceil(partners.length / 2)
            return (
              <>
                <MarqueeRow partners={partners.slice(0, half)} duration={55} />
                <MarqueeRow
                  partners={partners.slice(half)}
                  duration={60}
                  reverse
                />
              </>
            )
          }}
        </QueryState>
      </div>
    </section>
  )
}
