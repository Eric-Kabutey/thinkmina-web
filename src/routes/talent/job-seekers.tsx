import { createFileRoute } from '@tanstack/react-router'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { StepsList } from '#/components/division/steps-list'
import { InquiryForm } from '#/components/forms/inquiry-form'
import { footerCopy } from '#/content/layout'
import {
  jobSeekersCvCopy,
  jobSeekersHero,
  jobSeekersSeo,
  jobSeekersStepsCopy,
  talentCvForm,
} from '#/content/talent'
import { FEATURES } from '#/constants/features'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/talent/job-seekers')({
  head: () =>
    FEATURES.divisions
      ? seo({ ...jobSeekersSeo, path: '/talent/job-seekers' })
      : comingSoonHead('talent', '/talent/job-seekers'),
  component: JobSeekersPage,
})

function JobSeekersPage() {
  return (
    <>
      <DivisionHero {...jobSeekersHero} />
      <StepsList id="how" {...jobSeekersStepsCopy} />
      <ConversionBlock
        id="cv"
        {...jobSeekersCvCopy}
        aside={<DeskPhones lineId="general" title={footerCopy.callTitle} />}
      >
        <InquiryForm form={talentCvForm} />
      </ConversionBlock>
    </>
  )
}
