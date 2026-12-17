import { createFileRoute } from '@tanstack/react-router'
import { CohortsList } from '#/components/academy/cohorts-list'
import { ComingSoon } from '#/components/coming-soon/coming-soon'
import { CapabilityGrid } from '#/components/division/capability-grid'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { ServicesIndex } from '#/components/division/services-index'
import { ReasonsList } from '#/components/division/reasons-list'
import { InquiryFormTabs } from '#/components/forms/inquiry-form-tabs'
import { DivisionLayout } from '#/components/layout/division-layout'
import { FEATURES } from '#/constants/features'
import {
  academyEnrolCopy,
  academyFormTabs,
  academyHero,
  academyWhatWeDoCopy,
  academyNav,
  academyReasonsCopy,
  academySeo,
  individualsProgrammesCopy,
  organisationsProgrammesCopy,
} from '#/content/academy'
import { footerCopy } from '#/content/layout'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { cohortsQueryOptions } from '#/hooks/queries/cohorts.query'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

// Individuals and organisations share one page, each with its own section and form tab.
export const Route = createFileRoute('/academy')({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(capabilitiesQueryOptions('academy')),
      queryClient.ensureQueryData(cohortsQueryOptions()),
    ]),
  head: () =>
    FEATURES.divisions
      ? seo({ ...academySeo, path: '/academy' })
      : comingSoonHead('academy', '/academy'),
  component: FEATURES.divisions ? AcademyPage : ComingSoonPage,
})

function AcademyPage() {
  const { tabsLabel, ...enrolHeading } = academyEnrolCopy

  return (
    <DivisionLayout slug="academy" nav={academyNav}>
      <DivisionHero {...academyHero} />
      <ServicesIndex slug="academy" {...academyWhatWeDoCopy} />
      <CapabilityGrid
        slug="academy"
        group="individuals"
        id="individuals"
        {...individualsProgrammesCopy}
      />
      <CohortsList />
      <CapabilityGrid
        slug="academy"
        group="employers"
        id="organisations"
        {...organisationsProgrammesCopy}
      />
      <ReasonsList id="why" {...academyReasonsCopy} />
      <ConversionBlock
        id="enrol"
        {...enrolHeading}
        aside={<DeskPhones lineId="general" title={footerCopy.callTitle} />}
      >
        <InquiryFormTabs label={tabsLabel} tabs={academyFormTabs} />
      </ConversionBlock>
    </DivisionLayout>
  )
}

function ComingSoonPage() {
  return <ComingSoon slug="academy" />
}
