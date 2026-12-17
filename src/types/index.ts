// Single source of truth for every shape in the app: data and content, plus SEO.

// Content names icons by key; components/common/icon.tsx maps each key to a glyph.
export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'alert'
  | 'bell'
  | 'briefcase'
  | 'calendar'
  | 'check'
  | 'chevron-left'
  | 'chevron-right'
  | 'circle-check'
  | 'clapperboard'
  | 'clipboard'
  | 'clock'
  | 'close'
  | 'film'
  | 'graduation-cap'
  | 'handshake'
  | 'mail'
  | 'map-pin'
  | 'megaphone'
  | 'menu'
  | 'pause'
  | 'message-circle'
  | 'phone'
  | 'play'
  | 'presentation'
  | 'quote'
  | 'search'
  | 'sparkles'
  | 'star'
  | 'trending-up'
  | 'user'
  | 'user-check'
  | 'users'
  | 'video'

export interface PageSeo {
  title: string
  description: string
  image?: string
}

export interface SeoInput {
  title?: string
  description?: string
  path?: string
  image?: string
  noIndex?: boolean
}

export interface LinkItem {
  id: string
  label: string
  href: string
}

export interface ButtonLink extends LinkItem {
  variant: 'primary' | 'secondary' | 'light' | 'outline-light'
}

export interface TitledItem {
  id: string
  title: string
  body: string
}

// The four divisions; each one owns a path, an accent colour and an illustration.
export type DivisionSlug = 'agency' | 'media' | 'academy' | 'talent'

export interface Division {
  id: string
  slug: DivisionSlug
  order: number
  number: string
  name: string
  shortName: string
  tagline: string
  summary: string
  enterLabel: string
}

export interface PricingPackage {
  id: string
  division: DivisionSlug
  order: number
  name: string
  audience: string
  // Null until the client confirms a figure; the card then shows the quote label.
  price: string | null
  unit: string
  features: Array<string>
  featured?: boolean
}

// One block of the "What we do" index under a division hero.
export interface ServicesIndexGroup {
  // Academy splits its tracks into pathways; other divisions list everything in one group.
  group?: Capability['group']
  label?: string
  // The section further down the page that covers these services in full.
  href: string
}

export interface Capability {
  id: string
  division: DivisionSlug
  // Academy splits its tracks into pathways; other divisions leave this empty.
  group?: 'individuals' | 'employers'
  order: number
  icon: IconName
  title: string
  body: string
  // Shown on the PR & Marketing service cards.
  image?: Photo
}

export interface BeliefSlide {
  id: string
  title: string
  points: Array<string>
  image: Photo
}

export interface Photo {
  src: string
  alt: string
  width: number
  height: number
}

export interface VideoSource {
  src: string
  type: string
}

export interface Client {
  id: string
  order: number
  name: string
  sector: string
  // From the old site's "recent projects"; clients without one show only their name.
  caseStudy?: string
  // What the work covered, worded after the old site's "recent projects" intro.
  services?: Array<string>
  // Links to the partner record so the work section can reuse its logo.
  partnerId?: string
  image?: Photo
}

export interface Partner {
  id: string
  order: number
  name: string
  logo: Photo
}

export interface Production {
  id: string
  order: number
  caption: string
  image: Photo
}

export interface Sector {
  id: string
  order: number
  name: string
}

export interface Testimonial {
  id: string
  order: number
  quote: string
  author: string
  role: string
}

export interface Leader {
  id: string
  name: string
  role: string
  image: Photo | null
  quote: string
}

export type TeamGroupId =
  'leadership' | 'operations' | 'marketing' | 'production'

export interface TeamMember {
  id: string
  name: string
  role: string
  group: TeamGroupId
  image: Photo | null
  order: number
}

export interface PhoneLine {
  id: string
  label: string
  numbers: Array<string>
  // The number forms on this desk send to; must be a WhatsApp account.
  whatsapp: string
}

export interface OpeningHours {
  id: string
  days: string
  time: string
  // schema.org values for search engines; closed days leave opens and closes out.
  dayOfWeek: Array<string>
  opens?: string
  closes?: string
}

export interface Office {
  legalName: string
  address: string
  locality: string
  country: string
  email: string
  phones: Array<PhoneLine>
  hours: Array<OpeningHours>
}

export interface Cohort {
  id: string
  order: number
  track: string
  startsOn: string
  format: string
}

export type InquiryFormId =
  | 'agency-proposal'
  | 'media-quote'
  | 'academy-individual'
  | 'academy-corporate'
  | 'talent-hiring'
  | 'talent-cv'

export interface FormField {
  id: string
  name: string
  label: string
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea'
  required?: boolean
  options?: Array<string>
  placeholder?: string
  autoComplete?: string
  hint?: string
  wide?: boolean
}

// Forms have no backend: they compose a WhatsApp or email message for the visitor to send.
export type InquiryChannel = 'whatsapp' | 'email'

export interface InquiryFormContent {
  id: InquiryFormId
  subject: string
  // Which office phone line (and its WhatsApp number) receives this form.
  line: string
  fields: Array<FormField>
  note?: string
}

// One page can carry two forms (Academy, Talent); its id doubles as the link anchor.
export interface InquiryFormTab {
  id: string
  label: string
  form: InquiryFormContent
}

export interface OrbitBadge {
  id: string
  label: string
  division: DivisionSlug
}
