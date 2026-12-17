import { contactFields } from '#/content/forms'
import { agencyMediaSwitch } from '#/content/layout'
import type { HeaderNav } from '#/content/layout'
import type {
  BeliefSlide,
  ButtonLink,
  InquiryFormContent,
  PageSeo,
  ServicesIndexGroup,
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
  divisionSwitch: agencyMediaSwitch,
  links: [
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'process', label: 'How it works', href: '#process' },
    { id: 'packages', label: 'Packages', href: '#packages' },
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
  title: 'Build authority. Win market share.',
  titleEnd: 'Lead your category.',
  // Phones show this shorter line instead of the body.
  summary: 'Campaigns that launch brands and keep their customers.',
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

// The sections below the hero follow brand-lab-new.vercel.app, at the client's request.
export const agencyWhatWeDoCopy = {
  eyebrow: 'What we do',
  title: 'Four ways we build',
  titleEnd: 'brands people trust.',
  body: 'From the story you tell the press to the launch, the ads and the room on the day.',
  groups: [{ href: '#services' }] satisfies Array<ServicesIndexGroup>,
}

export const agencyBeliefIntro = {
  tag: 'What we believe',
  title: 'People buy from brands they trust.',
}

export const agencyBeliefSlides = {
  label: 'What we believe',
  example: { id: 'example', label: 'View example', href: '/#work' },
  previous: 'Previous slide',
  next: 'Next slide',
  goTo: 'Show slide',
  slides: [
    {
      id: 'trust',
      title: 'Build trust',
      points: ['Trust is the goal, not just reach.'],
      image: {
        src: '/images/work/opticalia.webp',
        alt: 'Reception of the Opticalia centre, whose launch Think Mina ran',
        width: 548,
        height: 672,
      },
    },
    {
      id: 'relevant',
      title: 'Stay relevant',
      points: ['Stay top of mind in your market.'],
      image: {
        src: '/images/media/fatima-khadi-show.webp',
        alt: 'Two presenters on location for a Think Mina show',
        width: 900,
        height: 1200,
      },
    },
    {
      id: 'grow',
      title: 'Grow your business',
      points: ['Turn visibility into revenue.'],
      image: {
        src: '/images/work/wave-agent.webp',
        alt: 'A customer at a Wave Mobile Money agent kiosk',
        width: 749,
        height: 900,
      },
    },
  ] satisfies Array<BeliefSlide>,
}

export const agencyServicesIntro = {
  tag: 'What we do',
  title: 'PR, marketing and launches, fully managed.',
  cta: {
    id: 'proposal',
    label: 'Request a proposal',
    href: '#proposal',
    variant: 'primary',
  } satisfies ButtonLink,
}

// The sticky panel beside the service cards.
export const agencyStrategyPanel = {
  title: 'Strategy',
  body: 'We map your market and audience before any campaign runs.',
  image: {
    src: '/images/divisions/talent-job-seekers.webp',
    alt: 'The Think Mina PR & Marketing office with the team at work',
    width: 1400,
    height: 815,
  },
}

export const agencyProcessIntro = {
  tag: 'How it works',
  title: 'From first brief to measurable growth.',
}

export const agencyProcess = {
  label: 'How it works',
  previous: 'Previous step',
  next: 'Next step',
  steps: [
    {
      id: 'diagnose',
      title: 'Diagnose',
      body: 'Market, competitors and audience, studied first.',
    },
    {
      id: 'plan',
      title: 'Plan',
      body: 'Goals, channels and a clear campaign calendar.',
    },
    {
      id: 'create',
      title: 'Create',
      body: 'Content and press material from Think Mina Media.',
    },
    {
      id: 'activate',
      title: 'Activate',
      body: 'PR, digital and on-the-ground, working together.',
    },
    {
      id: 'measure',
      title: 'Measure',
      body: 'Clear reports on reach, leads and retention.',
    },
  ] satisfies Array<TitledItem>,
}

export const agencyTestimonialsCopy = {
  tag: 'Testimonials',
  label: 'Client testimonials',
  previous: 'Previous testimonial',
  next: 'Next testimonial',
  goTo: 'Show testimonial',
}

export const agencyPackagesIntro = {
  tag: 'Packages',
  title: 'Packages for every stage.',
}

export const agencyPackagesCopy = {
  from: 'Starting at',
  customQuote: 'Custom quote',
  includes: 'Includes:',
  cta: {
    id: 'partner',
    label: 'Partner with us',
    href: '#proposal',
    variant: 'primary',
  } satisfies ButtonLink,
}

// Facts only: Bijilo base, the 15+ years claim and the client list all come from the client.
export const agencyWhoWeAre = {
  tag: 'Who we are',
  paragraphs: [
    'Think Mina PR & Marketing helps brands in The Gambia get known, trusted and chosen.',
    'Fifteen years of local insight, with Think Mina Media, the Academy and Talent under the same roof.',
  ],
}

export const agencyConnectCopy = {
  title: 'Ready to grow your brand? Let us talk.',
  cta: {
    id: 'partner',
    label: 'Partner with us',
    href: '#proposal',
    variant: 'light',
  } satisfies ButtonLink,
  image: {
    src: '/images/divisions/academy-individuals.webp',
    alt: '',
    width: 1290,
    height: 1008,
  },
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
