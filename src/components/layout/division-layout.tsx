import { SiteHeader } from '#/components/layout/site-header'
import { HERO_ID } from '#/constants'
import type { HeaderNav } from '#/content/layout'
import type { DivisionSlug } from '#/types'
import type { ReactNode } from 'react'

// Naming the division switches every accent token to its colour; the header floats over the hero.
export function DivisionLayout({
  slug,
  nav,
  children,
}: {
  slug: DivisionSlug
  nav: HeaderNav
  children: ReactNode
}) {
  return (
    <div data-division={slug}>
      <SiteHeader nav={nav} overlayUntil={HERO_ID} />
      {children}
    </div>
  )
}
