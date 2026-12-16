// Single source of truth for every shape in the app: data and content, plus SEO.

// Content names icons by key; components/common/icon.tsx maps each key to a glyph.
export type IconName = 'arrow-right' | 'alert'

export interface PageSeo {
  title: string
  description: string
}

export interface SeoInput {
  title?: string
  description?: string
  path?: string
  image?: string
  noIndex?: boolean
}
