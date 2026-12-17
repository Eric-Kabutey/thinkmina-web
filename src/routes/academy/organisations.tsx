import { createFileRoute } from '@tanstack/react-router'
import { CapabilityGrid } from '#/components/division/capability-grid'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { ReasonsList } from '#/components/division/reasons-list'
import { InquiryForm } from '#/components/forms/inquiry-form'
import {
  academyCorporateForm,
  academyReasonsCopy,
  organisationsEnrolCopy,
  organisationsHero,
  organisationsProgrammesCopy,
  organisationsSeo,
} from '#/content/academy'
import { footerCopy } from '#/content/layout'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { FEATURES } from '#/constants/features'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/academy/organisations')({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(capabilitiesQueryOptions('academy')),
  head: () =>
    FEATURES.divisions
      ? seo({ ...organisationsSeo, path: '/academy/organisations' })
      : comingSoonHead('academy', '/academy/organisations'),
  component: OrganisationsPage,
})

function OrganisationsPage() {
  return (
    <>
      <DivisionHero
        {...organisationsHero}
        highlights={{ slug: 'academy', group: 'employers' }}
      />
      <CapabilityGrid
        slug="academy"
        group="employers"
        id="programmes"
        {...organisationsProgrammesCopy}
      />
      <ReasonsList id="why" {...academyReasonsCopy} />
      <ConversionBlock
        id="enrol"
        {...organisationsEnrolCopy}
        aside={<DeskPhones lineId="general" title={footerCopy.callTitle} />}
      >
        <InquiryForm form={academyCorporateForm} />
      </ConversionBlock>
    </>
  )
}
