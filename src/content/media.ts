import { contactFields } from '#/content/forms'
import { agencyMediaSwitch } from '#/content/layout'
import type { HeaderNav } from '#/content/layout'
import type {
  ButtonLink,
  InquiryFormContent,
  PageSeo,
  ServicesIndexGroup,
  TitledItem,
} from '#/types'

export const mediaSeo: PageSeo = {
  title: 'TMM Video Production in The Gambia',
  description:
    'Think Mina Media (TMM) produces TV commercials, documentaries, event coverage, livestreams and social content in The Gambia.',
  image: '/og/media.png',
}

export const mediaNav: HeaderNav = {
  pill: 'Media',
  divisionSwitch: agencyMediaSwitch,
  links: [
    { id: 'services', label: 'Production', href: '#services' },
    { id: 'work', label: 'Our work', href: '#work' },
    { id: 'why', label: 'Why TMM', href: '#why' },
    { id: 'quote', label: 'Book a shoot', href: '#quote' },
  ],
  cta: {
    id: 'quote',
    label: 'Get a production quote',
    href: '#quote',
    variant: 'primary',
  },
}

export const mediaHero = {
  title: 'Visual storytelling',
  titleEnd: 'that moves audiences.',
  // Phones show this shorter line instead of the body.
  summary: 'Broadcast-ready film, from commercials to live events.',
  body: 'From TV commercials and documentaries to multi-camera live coverage, TMM produces broadcast-ready work grounded in West African storytelling.',
  actions: [
    {
      id: 'quote',
      label: 'Request a production quote',
      href: '#quote',
      variant: 'light',
    },
    {
      id: 'services',
      label: 'See what we produce',
      href: '#services',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
}

export const mediaWhatWeDoCopy = {
  eyebrow: 'What we do',
  title: 'Stories made',
  titleEnd: 'for every screen.',
  body: 'Broadcast, documentary, live and social, all shot and finished by one in-house crew.',
  groups: [{ href: '#services' }] satisfies Array<ServicesIndexGroup>,
}

export const mediaCapabilitiesCopy = {
  eyebrow: 'Production services',
  title: 'From first script',
  titleEnd: 'to final cut',
  body: 'One team for commercials, documentaries, live events and the social content that keeps them working.',
}

export const mediaGalleryCopy = {
  eyebrow: 'Recent productions',
  title: 'From our sets',
  body: 'Commercials, street shows, talk segments and drone work produced by the TMM crew.',
}

export const mediaReasonsCopy = {
  eyebrow: 'Why TMM',
  title: 'Why produce with Think Mina Media',
  items: [
    {
      id: 'end-to-end',
      title: 'End-to-end execution',
      body: 'One accountable team for logistics, permits, scripting, filming and post-production.',
    },
    {
      id: 'commercial',
      title: 'A commercial-first mindset',
      body: 'We sit inside the Think Mina group, so every frame is shot with distribution, audience and brand goals in mind.',
    },
  ] satisfies Array<TitledItem>,
}

export const mediaQuoteCopy = {
  eyebrow: 'Book a shoot',
  title: 'Ready to bring your next story to screen?',
  body: 'Share your dates, location and what you need delivered, and we will send you a production estimate.',
  deskTitle: 'Media desk',
}

export const mediaQuoteForm: InquiryFormContent = {
  id: 'media-quote',
  subject: 'Production quote request',
  line: 'media',
  fields: [
    contactFields.name,
    contactFields.organisation,
    contactFields.email,
    contactFields.phone,
    {
      id: 'project-type',
      name: 'projectType',
      label: 'Project type',
      type: 'select',
      required: true,
      options: [
        'Commercial or brand film',
        'Documentary',
        'Event coverage',
        'Social content',
        'Something else',
      ],
    },
    {
      id: 'shoot-window',
      name: 'shootWindow',
      label: 'Estimated shoot dates',
      type: 'text',
      placeholder: 'e.g. mid-March',
    },
    {
      id: 'brief',
      name: 'brief',
      label: 'Brief description',
      type: 'textarea',
      required: true,
      wide: true,
      placeholder: 'Location, deliverables and anything we should know.',
    },
  ],
}
