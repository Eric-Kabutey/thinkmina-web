import type { ButtonLink, OrbitBadge, PageSeo, TitledItem } from '#/types'

export const hubSeo: PageSeo = {
  title: 'PR, Media, Training & Recruitment in The Gambia',
  description:
    'Think Mina unites PR and marketing, Think Mina Media, Think Mina Academy and Talent & Staffing under one roof in Bijilo, The Gambia.',
  image: '/og/default.png',
}

export const heroCopy = {
  badge: 'Think Mina Group · Bijilo, The Gambia',
  title: ['One group.', 'Four engines for growth.'],
  body: 'Think Mina unites public relations, media production, workforce training and recruitment under one roof, helping organisations launch, scale and lead in The Gambia.',
  actions: [
    {
      id: 'divisions',
      label: 'Explore our divisions',
      href: '/#divisions',
      variant: 'light',
    },
    {
      id: 'consult',
      label: 'Book a consultation',
      href: '/#contact',
      variant: 'outline-light',
    },
  ] satisfies Array<ButtonLink>,
  divisionsTitle: 'Four divisions',
}

export const partnersCopy = {
  title: 'Our trusted partners',
  body: 'Brands across fintech, hospitality, healthcare and manufacturing have trusted Think Mina with their launches, campaigns and people.',
}

export const divisionsCopy = {
  title: 'Four divisions,',
  titleEnd: 'one team behind you',
  body: 'Each division has its own specialists and its own page. Pick the one that fits what you need next.',
}

// Map section: brand-lab's orbiting badges, one ring per pair of divisions, Bijilo pinned on the map.
export const orbitCopy = {
  eyebrow: 'Where we work',
  title: 'Rooted in The Gambia,',
  titleEnd: 'built for growth',
  body: 'Four divisions and one team, working from Bijilo for brands, institutions and the people they hire.',
  mapAlt: 'Map of Africa with The Gambia highlighted',
  pin: 'Think Mina · Bijilo',
  rings: {
    first: [
      { id: 'pr', label: 'PR & reputation', division: 'agency' },
      { id: 'launches', label: 'Product launches', division: 'agency' },
      { id: 'digital', label: 'Digital marketing', division: 'agency' },
      { id: 'events', label: 'Corporate events', division: 'agency' },
      { id: 'films', label: 'Brand films', division: 'media' },
      { id: 'docs', label: 'Documentaries', division: 'media' },
      { id: 'live', label: 'Live coverage', division: 'media' },
    ],
    second: [
      { id: 'bootcamps', label: 'Bootcamps', division: 'academy' },
      { id: 'corporate', label: 'Corporate training', division: 'academy' },
      { id: 'careers', label: 'Career readiness', division: 'academy' },
      { id: 'recruitment', label: 'Recruitment', division: 'talent' },
      { id: 'search', label: 'Executive search', division: 'talent' },
      { id: 'field', label: 'Field teams', division: 'talent' },
      { id: 'hr', label: 'HR advisory', division: 'talent' },
    ],
  } satisfies Record<string, Array<OrbitBadge>>,
}

export const ecosystemChainCopy = {
  eyebrow: 'Why the ecosystem',
  title: 'Most agencies stop at awareness',
  body: 'We build the whole growth chain, so the campaign, the content, the training and the people all pull in the same direction.',
  sectorsTitle: 'Sectors we serve',
  // Keyed by division so each step picks up that division's accent.
  steps: {
    agency: { title: 'Position', body: 'PR & Marketing positions your brand.' },
    media: {
      title: 'Produce',
      body: 'Think Mina Media makes the visuals that win attention.',
    },
    academy: {
      title: 'Train',
      body: 'The Academy trains your staff to keep your brand promise.',
    },
    talent: {
      title: 'Staff',
      body: 'Talent & Staffing places the people who keep you running.',
    },
  } satisfies Record<string, Omit<TitledItem, 'id'>>,
}

export const storyCopy = {
  eyebrow: 'About Think Mina',
  title: 'A growth partner built in The Gambia',
  // Draft from the Gemini research: confirm with the client before launch.
  paragraphs: [
    'Think Mina Ltd. is a PR, marketing, media production and human capital consultancy based in Bijilo. We believe lasting growth needs both a visible brand and capable people, so we work with companies, NGOs, start-ups and international entrants.',
    'From nationwide fintech campaigns to broadcast-ready stories and vetted professionals, Think Mina works as one growth partner under one roof.',
  ],
  // Both figures are the client's own claims from the old site's homepage.
  stats: [
    { id: 'years', value: '15+', label: 'Years of local expertise' },
    { id: 'people', value: '400+', label: 'Professionals ready to deploy' },
  ],
  ceoEyebrow: 'A word from our CEO',
  photoPending: 'Photo coming soon',
}

export const testimonialsCopy = {
  eyebrow: 'What clients say',
  title: 'Trusted on the launches that matter',
  label: 'Client testimonials',
  slide: 'testimonial',
  goTo: 'Show testimonial',
  previous: 'Previous testimonial',
  next: 'Next testimonial',
  rating: '5 out of 5',
}

export const ctaCopy = {
  title: 'Ready for your next milestone?',
  body: 'Grow your brand, produce standout media or build your team. Tell us what you are planning and we will put the right division on it.',
  call: 'Call',
  email: 'Email us',
}
