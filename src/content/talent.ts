import { contactFields } from '#/content/forms'
import type { AudienceSwitchContent, HeaderNav } from '#/content/layout'
import type {
  ButtonLink,
  InquiryFormContent,
  PageSeo,
  TitledItem,
} from '#/types'

const audiences: AudienceSwitchContent = {
  label: 'Talent & Staffing for',
  options: [
    { id: 'employers', label: 'Employers', href: '/talent/employers' },
    { id: 'job-seekers', label: 'Job seekers', href: '/talent/job-seekers' },
  ],
}

// ---- Employers --------------------------------------------------------------

export const employersSeo: PageSeo = {
  title: 'Recruitment & Staffing for Employers in The Gambia',
  description:
    'Think Mina Talent & Staffing: recruitment, executive search, managed staffing and HR advisory for organisations in The Gambia.',
  image: '/og/talent.png',
}

export const employersNav: HeaderNav = {
  pill: 'Talent',
  audiences,
  links: [
    { id: 'services', label: 'Solutions', href: '#services' },
    { id: 'process', label: 'How we hire', href: '#process' },
    { id: 'hire', label: 'Contact', href: '#hire' },
  ],
  cta: { id: 'hire', label: 'Hire talent', href: '#hire', variant: 'primary' },
}

export const employersHero = {
  image: {
    src: '/images/divisions/talent-team.webp',
    alt: 'The Think Mina team in branded blue shirts',
    width: 1280,
    height: 852,
  },
  badge: 'Think Mina Talent & Staffing · Employers',
  title: 'The right people,',
  titleEnd: 'vetted and ready to deliver.',
  body: 'Avoid costly hiring mistakes. We source, screen and manage strong professionals for corporate, technical and field roles in The Gambia.',
  actions: [
    {
      id: 'hire',
      label: 'Request a shortlist',
      href: '#hire',
      variant: 'light',
    },
    {
      id: 'services',
      label: 'See our solutions',
      href: '#services',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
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

export const employersHireCopy = {
  eyebrow: 'Employers',
  title: 'Need to fill a critical role or deploy a field team?',
  body: 'Tell us about the role and we will come back with a shortlist.',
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

// ---- Job seekers ------------------------------------------------------------

export const jobSeekersSeo: PageSeo = {
  title: 'Jobs & Career Opportunities in The Gambia',
  description:
    'Join the Think Mina talent pool to be matched with permanent, contract and project roles in finance, telecoms, NGOs, retail and corporate services.',
  image: '/og/talent.png',
}

export const jobSeekersNav: HeaderNav = {
  pill: 'Talent',
  audiences,
  links: [
    { id: 'how', label: 'How it works', href: '#how' },
    { id: 'cv', label: 'Send your CV', href: '#cv' },
  ],
  cta: { id: 'cv', label: 'Send your CV', href: '#cv', variant: 'primary' },
}

export const jobSeekersHero = {
  image: {
    src: '/images/divisions/talent-job-seekers.webp',
    alt: 'Think Mina staff working together in the office',
    width: 1400,
    height: 815,
  },
  badge: 'Think Mina Talent & Staffing · Job seekers',
  title: 'Advance your career',
  titleEnd: 'with leading employers.',
  body: 'Join our talent pool to be matched with permanent, contract and project roles in finance, telecoms, NGOs, retail and corporate services.',
  actions: [
    { id: 'cv', label: 'Send your CV', href: '#cv', variant: 'light' },
    {
      id: 'how',
      label: 'How it works',
      href: '#how',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
}

export const jobSeekersStepsCopy = {
  eyebrow: 'How it works',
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

export const jobSeekersCvCopy = {
  eyebrow: 'Job seekers',
  title: 'Looking for your next role?',
  body: 'Send your CV to join the Think Mina talent pool.',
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
