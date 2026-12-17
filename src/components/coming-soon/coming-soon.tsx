import { Container } from '#/components/common/container'
import { HeroActions } from '#/components/common/hero-actions'
import { HeroBackdrop } from '#/components/common/hero-backdrop'
import { HeroBadge } from '#/components/common/hero-badge'
import { HeroChips } from '#/components/common/hero-chips'
import { Reveal } from '#/components/common/reveal'
import { SiteHeader } from '#/components/layout/site-header'
import { HERO_ID } from '#/constants'
import { comingSoonCopy } from '#/content/coming-soon'
import { formCopy } from '#/content/forms'
import { hubNav } from '#/content/layout'
import { useCapabilitiesQuery } from '#/hooks/queries/capabilities.query'
import { useDivisionsQuery } from '#/hooks/queries/divisions.query'
import { useOfficeQuery } from '#/hooks/queries/office.query'
import { whatsappHref } from '#/lib/inquiry-message'
import type { DivisionSlug } from '#/types'

// Stands in for a division page until it launches: the division's photo, accent and services.
export function ComingSoon({ slug }: { slug: DivisionSlug }) {
  const { data: divisions = [] } = useDivisionsQuery()
  const { data: capabilities = [] } = useCapabilitiesQuery(slug)
  const { data: office } = useOfficeQuery()
  const division = divisions.find((item) => item.slug === slug)
  const page = comingSoonCopy.pages[slug]
  const line =
    office?.phones.find((phone) => phone.id === page.line) ??
    office?.phones.at(0)
  if (!division) return null

  const message = `${formCopy.greeting}\n\n${comingSoonCopy.enquiry} ${division.name}.`

  return (
    <div data-division={slug}>
      <SiteHeader
        nav={{ pill: page.pill, links: hubNav.links, cta: hubNav.cta }}
        overlayUntil={HERO_ID}
      />
      <section
        id={HERO_ID}
        className="relative -mt-16 flex min-h-[calc(100svh-2.25rem)] items-center overflow-hidden bg-cinema text-white"
      >
        <HeroBackdrop image={page.image} />

        <Container className="relative flex flex-col items-center pt-36 pb-24 text-center sm:pt-40">
          <Reveal>
            <HeroBadge>
              {division.name} · {comingSoonCopy.badge}
            </HeroBadge>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] font-normal tracking-tight text-balance sm:text-7xl">
              <span className="block">{comingSoonCopy.title[0]}</span>
              <span className="block font-light text-white/90">
                {comingSoonCopy.title[1]}
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {division.summary} {comingSoonCopy.body}
            </p>
          </Reveal>
          {line && office && (
            <Reveal delay={0.3} className="flex w-full justify-center">
              <HeroActions
                actions={[
                  {
                    id: 'whatsapp',
                    label: comingSoonCopy.whatsapp,
                    href: whatsappHref(line.whatsapp, message),
                    variant: 'light',
                  },
                  comingSoonCopy.home,
                ]}
              />
            </Reveal>
          )}
          {capabilities.length > 0 && (
            <Reveal delay={0.4}>
              <HeroChips
                title={comingSoonCopy.comingTitle}
                items={capabilities.map((item) => ({
                  id: item.id,
                  label: item.title,
                }))}
              />
            </Reveal>
          )}
          {office && (
            <Reveal delay={0.5}>
              <p className="mt-10 text-sm text-white/60">
                {comingSoonCopy.emailLead}{' '}
                <a
                  href={`mailto:${office.email}`}
                  className="font-medium text-white underline-offset-4 hover:underline"
                >
                  {office.email}
                </a>
              </p>
            </Reveal>
          )}
        </Container>
      </section>
    </div>
  )
}
