import { createFileRoute } from '@tanstack/react-router'
import { BeliefCarousel } from '#/components/agency/belief-carousel'
import { ConnectPanel } from '#/components/agency/connect-panel'
import { PlanCards } from '#/components/agency/plan-cards'
import { ProcessCarousel } from '#/components/agency/process-carousel'
import { SectionIntro } from '#/components/agency/section-intro'
import { ServiceShowcase } from '#/components/agency/service-showcase'
import { TestimonialPanel } from '#/components/agency/testimonial-panel'
import { WhoWeAre } from '#/components/agency/who-we-are'
import { ComingSoon } from '#/components/coming-soon/coming-soon'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { ServicesIndex } from '#/components/division/services-index'
import { InquiryForm } from '#/components/forms/inquiry-form'
import { DivisionLayout } from '#/components/layout/division-layout'
import { FEATURES } from '#/constants/features'
import {
  agencyBeliefIntro,
  agencyHero,
  agencyWhatWeDoCopy,
  agencyNav,
  agencyPackagesIntro,
  agencyProcessIntro,
  agencyProposalCopy,
  agencyProposalForm,
  agencySeo,
  agencyServicesIntro,
} from '#/content/agency'
import { footerCopy } from '#/content/layout'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { pricingQueryOptions } from '#/hooks/queries/pricing.query'
import { testimonialsQueryOptions } from '#/hooks/queries/testimonials.query'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/agency')({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(capabilitiesQueryOptions('agency')),
      queryClient.ensureQueryData(testimonialsQueryOptions()),
      queryClient.ensureQueryData(pricingQueryOptions()),
    ]),
  head: () =>
    FEATURES.divisions
      ? seo({ ...agencySeo, path: '/agency' })
      : comingSoonHead('agency', '/agency'),
  component: FEATURES.divisions ? AgencyPage : ComingSoonPage,
})

// Below the hero, the page follows brand-lab-new.vercel.app on its light grey canvas.
function AgencyPage() {
  return (
    <DivisionLayout slug="agency" nav={agencyNav}>
      <DivisionHero {...agencyHero} />
      <ServicesIndex slug="agency" {...agencyWhatWeDoCopy} />
      <div className="bg-surface">
        <SectionIntro {...agencyBeliefIntro} />
        <BeliefCarousel />
        <SectionIntro id="services" {...agencyServicesIntro} />
        <ServiceShowcase />
        <SectionIntro id="process" {...agencyProcessIntro} />
        <ProcessCarousel />
        <TestimonialPanel />
        <SectionIntro id="packages" {...agencyPackagesIntro} />
        <PlanCards />
        <WhoWeAre />
        <ConnectPanel />
      </div>
      <ConversionBlock
        id="proposal"
        {...agencyProposalCopy}
        aside={<DeskPhones lineId="general" title={footerCopy.callTitle} />}
      >
        <InquiryForm form={agencyProposalForm} />
      </ConversionBlock>
    </DivisionLayout>
  )
}

function ComingSoonPage() {
  return <ComingSoon slug="agency" />
}
