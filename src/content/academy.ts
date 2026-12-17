import { contactFields } from '#/content/forms'
import type { AudienceSwitchContent, HeaderNav } from '#/content/layout'
import type {
  ButtonLink,
  InquiryFormContent,
  PageSeo,
  TitledItem,
} from '#/types'

const audiences: AudienceSwitchContent = {
  label: 'Academy for',
  options: [
    { id: 'individuals', label: 'Individuals', href: '/academy/individuals' },
    {
      id: 'organisations',
      label: 'Organisations',
      href: '/academy/organisations',
    },
  ],
}

export const academyReasonsCopy = {
  eyebrow: 'Why the Academy',
  title: 'The Academy advantage',
  items: [
    {
      id: 'practitioners',
      title: 'Taught by practitioners',
      body: 'Courses are led by working marketing strategists, media producers and HR specialists, not textbook lecturers.',
    },
    {
      id: 'pathway',
      title: 'A path to employers',
      body: 'Strong graduates can be put forward for roles through Think Mina Talent & Staffing.',
    },
  ] satisfies Array<TitledItem>,
}

// ---- Individuals ------------------------------------------------------------

export const individualsSeo: PageSeo = {
  title: 'Academy Bootcamps & Career Training in The Gambia',
  description:
    'Think Mina Academy bootcamps in digital marketing and media production, plus career readiness coaching for graduates in The Gambia.',
  image: '/og/academy.png',
}

export const individualsNav: HeaderNav = {
  pill: 'Academy',
  audiences,
  links: [
    { id: 'programmes', label: 'Programmes', href: '#programmes' },
    { id: 'cohorts', label: 'Upcoming cohorts', href: '#cohorts' },
    { id: 'why', label: 'Why the Academy', href: '#why' },
  ],
  cta: { id: 'enrol', label: 'Enrol now', href: '#enrol', variant: 'primary' },
}

export const individualsHero = {
  image: {
    src: '/images/divisions/academy-individuals.webp',
    alt: 'Young professionals celebrating together with a high five',
    width: 1290,
    height: 1008,
  },
  badge: 'Think Mina Academy · Individuals',
  title: 'Practical skills for',
  titleEnd: 'modern professionals.',
  body: 'Hands-on bootcamps and career coaching that close the gap between classroom theory and workplace reality.',
  actions: [
    { id: 'enrol', label: 'Reserve a seat', href: '#enrol', variant: 'light' },
    {
      id: 'programmes',
      label: 'See programmes',
      href: '#programmes',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
}

export const individualsProgrammesCopy = {
  eyebrow: 'Open cohorts',
  title: 'Programmes for',
  titleEnd: 'individuals & graduates',
  body: 'Short, practical courses taught by people who do this work every day.',
}

export const academyCohortsCopy = {
  eyebrow: 'Upcoming cohorts',
  title: 'Join the next intake',
  starts: 'Starts',
  empty: {
    title: 'Next dates coming soon',
    body: 'Register your interest and we will tell you when the next cohort opens.',
    cta: {
      id: 'register',
      label: 'Register interest',
      href: '#enrol',
      variant: 'primary',
    } satisfies ButtonLink,
  },
}

export const individualsEnrolCopy = {
  eyebrow: 'Enrol',
  title: 'Invest in your career',
  body: 'Reserve a seat on an open cohort and we will send you dates, fees and next steps.',
}

export const academyIndividualForm: InquiryFormContent = {
  id: 'academy-individual',
  subject: 'Academy enrolment',
  line: 'general',
  fields: [
    contactFields.name,
    contactFields.email,
    contactFields.phone,
    {
      id: 'track',
      name: 'track',
      label: 'Track of interest',
      type: 'select',
      required: true,
      options: [
        'Digital marketing & brand communication',
        'Media production & storytelling',
        'Career launchpad & workplace readiness',
      ],
    },
  ],
}

// ---- Organisations ----------------------------------------------------------

export const organisationsSeo: PageSeo = {
  title: 'Corporate Training for Teams in The Gambia',
  description:
    'Custom in-house training from Think Mina Academy: customer experience, sales and negotiation, and leadership for organisations in The Gambia.',
  image: '/og/academy.png',
}

export const organisationsNav: HeaderNav = {
  pill: 'Academy',
  audiences,
  links: [
    { id: 'programmes', label: 'Programmes', href: '#programmes' },
    { id: 'why', label: 'Why the Academy', href: '#why' },
  ],
  cta: {
    id: 'enrol',
    label: 'Request training',
    href: '#enrol',
    variant: 'primary',
  },
}

export const organisationsHero = {
  image: {
    src: '/images/divisions/academy-session.webp',
    alt: 'A Think Mina team working session around a meeting table',
    width: 1400,
    height: 1050,
  },
  badge: 'Think Mina Academy · Organisations',
  title: 'Training that lifts',
  titleEnd: 'your whole team.',
  body: 'Custom in-house programmes in customer experience, sales and leadership, shaped around your goals and your people.',
  actions: [
    {
      id: 'enrol',
      label: 'Request corporate training',
      href: '#enrol',
      variant: 'light',
    },
    {
      id: 'programmes',
      label: 'See programmes',
      href: '#programmes',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
}

export const organisationsProgrammesCopy = {
  eyebrow: 'Custom corporate training',
  title: 'Programmes for',
  titleEnd: 'employers & institutions',
  body: 'Delivered at your offices or ours, and tailored to your sector and your team.',
}

export const organisationsEnrolCopy = {
  eyebrow: 'Corporate training',
  title: 'Upskill your team',
  body: 'Tell us what your team needs and we will shape a programme around it.',
}

export const academyCorporateForm: InquiryFormContent = {
  id: 'academy-corporate',
  subject: 'Corporate training request',
  line: 'general',
  fields: [
    contactFields.name,
    contactFields.organisation,
    contactFields.email,
    contactFields.phone,
    {
      id: 'track',
      name: 'track',
      label: 'Training needed',
      type: 'select',
      required: true,
      wide: true,
      options: [
        'Customer experience & service excellence',
        'Sales, negotiation & business development',
        'Leadership & team communication',
        'Something else',
      ],
    },
    {
      id: 'message',
      name: 'message',
      label: 'Team size and goals',
      type: 'textarea',
      wide: true,
      placeholder:
        'How many people, and what should change after the training?',
    },
  ],
}
