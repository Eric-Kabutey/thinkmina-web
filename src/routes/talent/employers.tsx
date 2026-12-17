import { createFileRoute } from '@tanstack/react-router'
import { CapabilityGrid } from '#/components/division/capability-grid'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { StepsList } from '#/components/division/steps-list'
import { InquiryForm } from '#/components/forms/inquiry-form'
import { footerCopy } from '#/content/layout'
import {
  employersCapabilitiesCopy,
  employersHero,
  employersHireCopy,
  employersSeo,
  employersStepsCopy,
  talentHiringForm,
} from '#/content/talent'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { FEATURES } from '#/constants/features'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/talent/employers')({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(capabilitiesQueryOptions('talent')),
  head: () =>
    FEATURES.divisions
      ? seo({ ...employersSeo, path: '/talent/employers' })
      : comingSoonHead('talent', '/talent/employers'),
  component: EmployersPage,
})

function EmployersPage() {
  return (
    <>
      <DivisionHero {...employersHero} highlights={{ slug: 'talent' }} />
      <CapabilityGrid slug="talent" {...employersCapabilitiesCopy} />
      <StepsList id="process" {...employersStepsCopy} />
      <ConversionBlock
        id="hire"
        {...employersHireCopy}
        aside={<DeskPhones lineId="general" title={footerCopy.callTitle} />}
      >
        <InquiryForm form={talentHiringForm} />
      </ConversionBlock>
    </>
  )
}
