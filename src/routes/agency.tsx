import { createFileRoute } from '@tanstack/react-router'
import { CapabilityGrid } from '#/components/division/capability-grid'
import { ClientGrid } from '#/components/division/client-grid'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { StepsList } from '#/components/division/steps-list'
import { InquiryForm } from '#/components/forms/inquiry-form'
import { DivisionLayout } from '#/components/layout/division-layout'
import {
  agencyCapabilitiesCopy,
  agencyHero,
  agencyNav,
  agencyProposalCopy,
  agencyProposalForm,
  agencySeo,
  agencyStepsCopy,
  agencyWorkCopy,
} from '#/content/agency'
import { footerCopy } from '#/content/layout'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { clientsQueryOptions } from '#/hooks/queries/clients.query'
import { ComingSoon } from '#/components/coming-soon/coming-soon'
import { FEATURES } from '#/constants/features'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/agency')({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(capabilitiesQueryOptions('agency')),
      queryClient.ensureQueryData(clientsQueryOptions()),
    ]),
  head: () =>
    FEATURES.divisions
      ? seo({ ...agencySeo, path: '/agency' })
      : comingSoonHead('agency', '/agency'),
  component: FEATURES.divisions ? AgencyPage : ComingSoonPage,
})

function AgencyPage() {
  return (
    <DivisionLayout slug="agency" nav={agencyNav}>
      <DivisionHero {...agencyHero} highlights={{ slug: 'agency' }} />
      <CapabilityGrid slug="agency" {...agencyCapabilitiesCopy} />
      <StepsList id="approach" {...agencyStepsCopy} />
      <ClientGrid id="work" {...agencyWorkCopy} />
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
