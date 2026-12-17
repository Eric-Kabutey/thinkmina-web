import { contactFields } from '#/content/forms'
import type { HeaderNav } from '#/content/layout'
import type {
  ButtonLink,
  InquiryFormContent,
  InquiryFormTab,
  PageSeo,
  ServicesIndexGroup,
  TitledItem,
} from '#/types'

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

export const academySeo: PageSeo = {
  title: 'Academy Bootcamps & Corporate Training in The Gambia',
  description:
    'Think Mina Academy: bootcamps and career coaching for individuals, and custom in-house training for organisations in The Gambia.',
  image: '/og/academy.png',
}

export const academyNav: HeaderNav = {
  pill: 'Academy',
  links: [
    { id: 'individuals', label: 'Individuals', href: '#individuals' },
    { id: 'cohorts', label: 'Upcoming cohorts', href: '#cohorts' },
    { id: 'organisations', label: 'Organisations', href: '#organisations' },
    { id: 'why', label: 'Why the Academy', href: '#why' },
  ],
  cta: { id: 'enrol', label: 'Enrol now', href: '#enrol', variant: 'primary' },
}

export const academyHero = {
  image: {
    src: '/images/divisions/academy-individuals.webp',
    alt: 'Young professionals celebrating together with a high five',
    width: 1290,
    height: 1008,
  },
  title: 'Practical skills for',
  titleEnd: 'professionals and teams.',
  // Phones show this shorter line instead of the body.
  summary: 'Bootcamps for individuals, training for whole teams.',
  body: 'Hands-on bootcamps and career coaching for individuals, and custom in-house training for organisations, closing the gap between theory and the workplace.',
  actions: [
    {
      id: 'individuals',
      label: 'For individuals',
      href: '#individuals',
      variant: 'light',
    },
    {
      id: 'organisations',
      label: 'For organisations',
      href: '#organisations',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
}

export const academyWhatWeDoCopy = {
  eyebrow: 'What we do',
  title: 'Training for people',
  titleEnd: 'and the teams they join.',
  body: 'Open bootcamps for individuals and graduates, and custom programmes for organisations.',
  groups: [
    { group: 'individuals', label: 'For individuals', href: '#individuals' },
    { group: 'employers', label: 'For organisations', href: '#organisations' },
  ] satisfies Array<ServicesIndexGroup>,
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

export const organisationsProgrammesCopy = {
  eyebrow: 'Custom corporate training',
  title: 'Programmes for',
  titleEnd: 'employers & institutions',
  body: 'Delivered at your offices or ours, and tailored to your sector and your team.',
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

export const academyEnrolCopy = {
  eyebrow: 'Enrol',
  title: 'Invest in your career or your team',
  body: 'Reserve a seat on an open cohort, or tell us what your team needs and we will shape a programme around it.',
  tabsLabel: 'Who is enrolling',
}

export const academyFormTabs: Array<InquiryFormTab> = [
  { id: 'enrol-individual', label: 'Individuals', form: academyIndividualForm },
  {
    id: 'enrol-organisation',
    label: 'Organisations',
    form: academyCorporateForm,
  },
]
