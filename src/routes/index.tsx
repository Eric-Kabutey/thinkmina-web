import { createFileRoute } from '@tanstack/react-router'
import { DivisionsSection } from '#/components/home/divisions-section'
import { EcosystemChain } from '#/components/home/ecosystem-chain'
import { FinalCta } from '#/components/home/final-cta'
import { HomeHero } from '#/components/home/home-hero'
import { PricingSection } from '#/components/home/pricing-section'
import { PartnersStrip } from '#/components/home/partners-strip'
import { ServicesOrbit } from '#/components/home/services-orbit'
import { StorySection } from '#/components/home/story-section'
import { TestimonialsSection } from '#/components/home/testimonials-section'
import { WorkSection } from '#/components/home/work-section'
import { SiteHeader } from '#/components/layout/site-header'
import { HERO_ID } from '#/constants'
import { hubSeo } from '#/content/hub'
import { hubNav } from '#/content/layout'
import { partnersQueryOptions } from '#/hooks/queries/partners.query'
import { clientsQueryOptions } from '#/hooks/queries/clients.query'
import { leadersQueryOptions } from '#/hooks/queries/leaders.query'
import { pricingQueryOptions } from '#/hooks/queries/pricing.query'
import { sectorsQueryOptions } from '#/hooks/queries/sectors.query'
import { testimonialsQueryOptions } from '#/hooks/queries/testimonials.query'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/')({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(partnersQueryOptions()),
      queryClient.ensureQueryData(clientsQueryOptions()),
      queryClient.ensureQueryData(pricingQueryOptions()),
      queryClient.ensureQueryData(leadersQueryOptions()),
      queryClient.ensureQueryData(sectorsQueryOptions()),
      queryClient.ensureQueryData(testimonialsQueryOptions()),
    ]),
  head: () => seo({ ...hubSeo, path: '/' }),
  component: HubPage,
})

function HubPage() {
  return (
    <>
      <SiteHeader nav={hubNav} overlayUntil={HERO_ID} />
      <HomeHero />
      <PartnersStrip />
      <DivisionsSection />
      <ServicesOrbit />
      <EcosystemChain />
      <WorkSection />
      <StorySection />
      <PricingSection />
      <TestimonialsSection />
      <FinalCta />
    </>
  )
}
