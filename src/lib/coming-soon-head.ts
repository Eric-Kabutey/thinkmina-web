/**
 * Head for a division page while it shows "coming soon": its own title, kept out of search.
 * @author Joseph Nartey
 */
import { comingSoonCopy } from '#/content/coming-soon'
import { seo } from '#/lib/seo'
import type { DivisionSlug } from '#/types'

export function comingSoonHead(slug: DivisionSlug, path: string) {
  return seo({
    title: comingSoonCopy.pages[slug].seoTitle,
    description: comingSoonCopy.seoDescription,
    path,
    image: `/og/${slug}.png`,
    noIndex: true,
  })
}
