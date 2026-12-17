import { createFileRoute } from '@tanstack/react-router'
import { CapabilityGrid } from '#/components/division/capability-grid'
import { ConversionBlock } from '#/components/division/conversion-block'
import { DeskPhones } from '#/components/division/desk-phones'
import { DivisionHero } from '#/components/division/division-hero'
import { ServicesIndex } from '#/components/division/services-index'
import { ProductionGallery } from '#/components/division/production-gallery'
import { ReasonsList } from '#/components/division/reasons-list'
import { InquiryForm } from '#/components/forms/inquiry-form'
import { DivisionLayout } from '#/components/layout/division-layout'
import {
  mediaCapabilitiesCopy,
  mediaGalleryCopy,
  mediaHero,
  mediaWhatWeDoCopy,
  mediaNav,
  mediaQuoteCopy,
  mediaQuoteForm,
  mediaReasonsCopy,
  mediaSeo,
} from '#/content/media'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { productionsQueryOptions } from '#/hooks/queries/productions.query'
import { ComingSoon } from '#/components/coming-soon/coming-soon'
import { FEATURES } from '#/constants/features'
import { comingSoonHead } from '#/lib/coming-soon-head'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/media')({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(capabilitiesQueryOptions('media')),
      queryClient.ensureQueryData(productionsQueryOptions()),
    ]),
  head: () =>
    FEATURES.divisions
      ? seo({ ...mediaSeo, path: '/media' })
      : comingSoonHead('media', '/media'),
  component: FEATURES.divisions ? MediaPage : ComingSoonPage,
})

function MediaPage() {
  const { deskTitle, ...quoteCopy } = mediaQuoteCopy

  return (
    <DivisionLayout slug="media" nav={mediaNav}>
      <DivisionHero video {...mediaHero} />
      <ServicesIndex slug="media" {...mediaWhatWeDoCopy} />
      <CapabilityGrid slug="media" {...mediaCapabilitiesCopy} />
      <ProductionGallery id="work" {...mediaGalleryCopy} />
      <ReasonsList id="why" {...mediaReasonsCopy} />
      <ConversionBlock
        id="quote"
        {...quoteCopy}
        aside={<DeskPhones lineId="media" title={deskTitle} />}
      >
        <InquiryForm form={mediaQuoteForm} />
      </ConversionBlock>
    </DivisionLayout>
  )
}

function ComingSoonPage() {
  return <ComingSoon slug="media" />
}
