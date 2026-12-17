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

export const talentSeo: PageSeo = {
  title: 'Recruitment, Staffing & Jobs in The Gambia',
  description:
    'Think Mina Talent & Staffing: recruitment, executive search and managed staffing for employers, and a talent pool for job seekers in The Gambia.',
  image: '/og/talent.png',
}

export const talentNav: HeaderNav = {
  pill: 'Talent',
  links: [
    { id: 'services', label: 'Solutions', href: '#services' },
    { id: 'process', label: 'How we hire', href: '#process' },
    { id: 'job-seekers', label: 'Job seekers', href: '#job-seekers' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  cta: {
    id: 'hire',
    label: 'Hire talent',
    href: '#hire',
    variant: 'primary',
  },
}

export const talentHero = {
  image: {
    src: '/images/divisions/talent-team.webp',
    alt: 'The Think Mina team in branded blue shirts',
    width: 1280,
    height: 852,
  },
  title: 'The right people,',
  titleEnd: 'vetted and ready to deliver.',
  // Phones show this shorter line instead of the body.
  summary: 'Vetted people for employers, real roles for job seekers.',
  body: 'We source, screen and manage strong professionals for employers, and match job seekers with permanent, contract and project roles in The Gambia.',
  actions: [
    {
      id: 'hire',
      label: 'Request a shortlist',
      href: '#hire',
      variant: 'light',
    },
    {
      id: 'cv',
      label: 'Send your CV',
      href: '#cv',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
}

export const talentWhatWeDoCopy = {
  eyebrow: 'What we do',
  title: 'Hiring, staffing',
  titleEnd: 'and the HR behind it.',
  body: 'Everything an employer needs to find, place and keep good people in The Gambia.',
  groups: [{ href: '#services' }] satisfies Array<ServicesIndexGroup>,
}

export const employersCapabilitiesCopy = {
  eyebrow: 'Employer solutions',
  title: 'Hiring and staffing,',
  titleEnd: 'handled end to end',
  body: 'A wrong hire costs time, momentum and money. We take the friction out of finding and managing your people.',
}

export const employersStepsCopy = {
  eyebrow: 'How we hire',
  title: 'From role profile to first day',
  steps: [
    {
      id: 'profile',
      title: 'Profile the role',
      body: 'We agree the skills, experience and culture fit the role needs, and the salary range it can carry.',
    },
    {
      id: 'source',
      title: 'Source and screen',
      body: 'Targeted sourcing, competency interviews and reference checks, so only strong candidates reach you.',
    },
    {
      id: 'shortlist',
      title: 'Shortlist and onboard',
      body: 'You meet a short list of the best candidates, and we support onboarding through probation.',
    },
  ] satisfies Array<TitledItem>,
}

export const talentHiringForm: InquiryFormContent = {
  id: 'talent-hiring',
  subject: 'Hiring request',
  line: 'general',
  fields: [
    contactFields.name,
    contactFields.organisation,
    { ...contactFields.email, label: 'Work email' },
    contactFields.phone,
    {
      id: 'role',
      name: 'role',
      label: 'Role to fill',
      type: 'text',
      required: true,
      wide: true,
      placeholder: 'e.g. Sales supervisor',
    },
    {
      id: 'headcount',
      name: 'headcount',
      label: 'How many people',
      type: 'select',
      required: true,
      options: ['1', '2–5', '6–20', 'More than 20'],
    },
    {
      id: 'start',
      name: 'start',
      label: 'When do you need them',
      type: 'select',
      required: true,
      options: [
        'As soon as possible',
        'Within a month',
        'In 1–3 months',
        'Not sure yet',
      ],
    },
  ],
}

export const jobSeekersStepsCopy = {
  eyebrow: 'For job seekers',
  title: 'Three steps to your next role',
  steps: [
    {
      id: 'submit',
      title: 'Send your CV',
      body: 'Send your latest CV and tell us the kind of role you want.',
    },
    {
      id: 'screen',
      title: 'Complete our screening',
      body: 'A short skills and competency check so we can match you well.',
    },
    {
      id: 'match',
      title: 'Get matched',
      body: 'We introduce you directly to hiring managers, not to an inbox that never replies.',
    },
  ] satisfies Array<TitledItem>,
}

export const talentCvForm: InquiryFormContent = {
  id: 'talent-cv',
  subject: 'CV for the talent pool',
  line: 'general',
  note: 'Attach your CV (PDF or Word) in WhatsApp or your email before you press send.',
  fields: [
    contactFields.name,
    contactFields.email,
    contactFields.phone,
    {
      id: 'field',
      name: 'field',
      label: 'Your field',
      type: 'select',
      required: true,
      options: [
        'Finance & banking',
        'Telecoms',
        'NGO & development',
        'Retail',
        'Sales & marketing',
        'Administration',
        'Technical',
        'Other',
      ],
    },
    {
      id: 'summary',
      name: 'summary',
      label: 'Your experience in a sentence or two',
      type: 'textarea',
      wide: true,
    },
  ],
}

export const talentContactCopy = {
  eyebrow: 'Get in touch',
  title: 'Hiring, or looking for your next role?',
  body: 'Request a shortlist of vetted candidates, or send your CV to join the Think Mina talent pool.',
  tabsLabel: 'I am',
}

export const talentFormTabs: Array<InquiryFormTab> = [
  { id: 'hire', label: 'Hiring', form: talentHiringForm },
  { id: 'cv', label: 'Looking for a role', form: talentCvForm },
]
