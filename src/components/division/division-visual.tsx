import { AcademyVisual } from '#/components/division/academy-visual'
import { AgencyVisual } from '#/components/division/agency-visual'
import { MediaVisual } from '#/components/division/media-visual'
import { TalentVisual } from '#/components/division/talent-visual'
import type { DivisionSlug } from '#/types'

const visuals = {
  agency: AgencyVisual,
  media: MediaVisual,
  academy: AcademyVisual,
  talent: TalentVisual,
} satisfies Record<DivisionSlug, () => React.ReactNode>

// Decorative only: the text beside or below each illustration carries the meaning.
export function DivisionVisual({ slug }: { slug: DivisionSlug }) {
  const Visual = visuals[slug]
  return (
    <div aria-hidden className="flex h-full w-full items-end justify-center">
      <Visual />
    </div>
  )
}
