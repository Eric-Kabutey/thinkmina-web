import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '#/components/coming-soon/coming-soon'
import { CapabilityGrid } from '#/components/division/capability-grid'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { ServicesIndex } from '#/components/division/services-index'
import { StepsList } from '#/components/division/steps-list'
import { InquiryFormTabs } from '#/components/forms/inquiry-form-tabs'
import { DivisionLayout } from '#/components/layout/division-layout'
import { FEATURES } from '#/constants/features'
import { footerCopy } from '#/content/layout'
import {
  employersCapabilitiesCopy,
  employersStepsCopy,
  jobSeekersStepsCopy,
  talentContactCopy,
  talentFormTabs,
  talentHero,
  talentWhatWeDoCopy,
  talentNav,
  talentSeo,
} from '#/content/talent'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

// Employers and job seekers share one page; the contact form has a tab for each.
export const Route = createFileRoute('/talent')({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(capabilitiesQueryOptions('talent')),
  head: () =>
    FEATURES.divisions
      ? seo({ ...talentSeo, path: '/talent' })
      : comingSoonHead('talent', '/talent'),
  component: FEATURES.divisions ? TalentPage : ComingSoonPage,
})

function TalentPage() {
  const { tabsLabel, ...contactHeading } = talentContactCopy

  return (
    <DivisionLayout slug="talent" nav={talentNav}>
      <DivisionHero {...talentHero} />
      <ServicesIndex slug="talent" {...talentWhatWeDoCopy} />
      <CapabilityGrid slug="talent" {...employersCapabilitiesCopy} />
      <StepsList id="process" {...employersStepsCopy} />
      <StepsList id="job-seekers" muted={false} {...jobSeekersStepsCopy} />
      <ConversionBlock
        id="contact"
        {...contactHeading}
        aside={<DeskPhones lineId="general" title={footerCopy.callTitle} />}
      >
        <InquiryFormTabs label={tabsLabel} tabs={talentFormTabs} />
      </ConversionBlock>
    </DivisionLayout>
  )
}

function ComingSoonPage() {
  return <ComingSoon slug="talent" />
}
