import { createFileRoute } from '@tanstack/react-router'
import { CohortsList } from '#/components/academy/cohorts-list'
import { CapabilityGrid } from '#/components/division/capability-grid'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { ReasonsList } from '#/components/division/reasons-list'
import { InquiryForm } from '#/components/forms/inquiry-form'
import {
  academyIndividualForm,
  academyReasonsCopy,
  individualsEnrolCopy,
  individualsHero,
  individualsProgrammesCopy,
  individualsSeo,
} from '#/content/academy'
import { footerCopy } from '#/content/layout'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { cohortsQueryOptions } from '#/hooks/queries/cohorts.query'
import { FEATURES } from '#/constants/features'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/academy/individuals')({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(capabilitiesQueryOptions('academy')),
      queryClient.ensureQueryData(cohortsQueryOptions()),
    ]),
  head: () =>
    FEATURES.divisions
      ? seo({ ...individualsSeo, path: '/academy/individuals' })
      : comingSoonHead('academy', '/academy/individuals'),
  component: IndividualsPage,
})

function IndividualsPage() {
  return (
    <>
      <DivisionHero
        {...individualsHero}
        highlights={{ slug: 'academy', group: 'individuals' }}
      />
      <CapabilityGrid
        slug="academy"
        group="individuals"
        id="programmes"
        {...individualsProgrammesCopy}
      />
      <CohortsList />
      <ReasonsList id="why" {...academyReasonsCopy} />
      <ConversionBlock
        id="enrol"
        {...individualsEnrolCopy}
        aside={<DeskPhones lineId="general" title={footerCopy.callTitle} />}
      >
        <InquiryForm form={academyIndividualForm} />
      </ConversionBlock>
    </>
  )
}
