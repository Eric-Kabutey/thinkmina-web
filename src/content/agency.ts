import { contactFields } from '#/content/forms'
import type { HeaderNav } from '#/content/layout'
import type {
  ButtonLink,
  InquiryFormContent,
  PageSeo,
  TitledItem,
} from '#/types'

export const agencySeo: PageSeo = {
  title: 'PR & Marketing Agency in The Gambia',
  description:
    'Think Mina PR & Marketing: public relations, product launches, digital marketing and corporate events for brands in The Gambia.',
  image: '/og/agency.png',
}

export const agencyNav: HeaderNav = {
  pill: 'Agency',
  links: [
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'approach', label: 'Approach', href: '#approach' },
    { id: 'work', label: 'Track record', href: '#work' },
    { id: 'contact', label: 'Contact', href: '#proposal' },
  ],
  cta: {
    id: 'proposal',
    label: 'Request a proposal',
    href: '#proposal',
    variant: 'primary',
  },
}

export const agencyHero = {
  image: {
    src: '/images/divisions/agency-wave-campaign.webp',
    alt: 'Think Mina team in Wave Mobile Money shirts on a campaign activation',
    width: 1400,
    height: 1050,
  },
  badge: 'Think Mina PR & Marketing',
  title: 'Build authority. Win market share.',
  titleEnd: 'Lead your category.',
  body: 'We pair Gambian consumer insight with disciplined campaign execution to help brands launch faster, earn public trust and keep their customers.',
  actions: [
    {
      id: 'session',
      label: 'Book a strategy session',
      href: '#proposal',
      variant: 'light',
    },
    {
      id: 'work',
      label: 'See our work',
      href: '#work',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
}

export const agencyCapabilitiesCopy = {
  eyebrow: 'What we do',
  title: 'Campaigns built on',
  titleEnd: 'local insight',
  body: 'Great products fail without clear positioning and cultural relevance. We fix both, then turn awareness into adoption.',
}

export const agencyStepsCopy = {
  eyebrow: 'Our approach',
  title: 'A three-step campaign framework',
  steps: [
    {
      id: 'diagnose',
      title: 'Diagnose & map',
      body: 'We study your market position, competitors and the local cultural drivers before spending a dalasi on media.',
    },
    {
      id: 'activate',
      title: 'Architect & activate',
      body: 'We run joined-up PR, digital and on-the-ground activations shaped around how your audience finds and trusts brands.',
    },
    {
      id: 'measure',
      title: 'Measure & scale',
      body: 'Clear reporting on reach, engagement, leads and customer retention, so the next step is obvious.',
    },
  ] satisfies Array<TitledItem>,
}

export const agencyWorkCopy = {
  eyebrow: 'Track record',
  title: 'Trusted across mobile money, healthcare and agribusiness',
  body: 'A few of the launches and campaigns we have run.',
}

export const agencyProposalCopy = {
  eyebrow: 'Start a project',
  title: 'Launching a product or repositioning your brand?',
  body: 'Tell us your goals and timeline. Our strategy team will prepare a campaign roadmap for you.',
}

export const agencyProposalForm: InquiryFormContent = {
  id: 'agency-proposal',
  subject: 'Strategy proposal request',
  line: 'general',
  fields: [
    contactFields.name,
    contactFields.organisation,
    { ...contactFields.email, label: 'Work email' },
    contactFields.phone,
    {
      id: 'service',
      name: 'service',
      label: 'Service needed',
      type: 'select',
      required: true,
      wide: true,
      options: [
        'PR & reputation',
        'Product launch',
        'Digital growth',
        'Event management',
        'Not sure yet',
      ],
    },
    {
      id: 'brief',
      name: 'brief',
      label: 'Project brief',
      type: 'textarea',
      required: true,
      wide: true,
      placeholder: 'What are you launching, who is it for and when?',
    },
  ],
}
