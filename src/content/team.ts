import type { PageSeo, TeamGroupId } from '#/types'

export const teamSeo: PageSeo = {
  title: 'Meet Our Team',
  description:
    'Meet the people behind Think Mina: leadership, operations, marketing and PR, and the Think Mina Media production crew in Bijilo, The Gambia.',
  image: '/og/default.png',
}

// Heading and mantra are the client's own words from the old team page.
export const teamHeroCopy = {
  eyebrow: 'Our team',
  title: 'We bring a wealth of experience from diverse backgrounds',
  body: 'Our team is our greatest asset, and our mantra is simple: hire exceptional talent and empower them with the resources they need to unlock their full potential.',
  countLabel: 'people under one roof',
}

export interface TeamGroupContent {
  id: TeamGroupId
  title: string
  body: string
  order: number
}

export const teamGroups: Array<TeamGroupContent> = [
  {
    id: 'leadership',
    title: 'Leadership',
    body: 'The founders setting the direction for all four divisions.',
    order: 1,
  },
  {
    id: 'operations',
    title: 'Operations & administration',
    body: 'The people who keep the office, the diary and the front desk running.',
    order: 2,
  },
  {
    id: 'marketing',
    title: 'Marketing, PR & content',
    body: 'Campaigns, content and the client conversations behind them.',
    order: 3,
  },
  {
    id: 'production',
    title: 'Think Mina Media production',
    body: 'The crew behind the camera, from planning the shoot to getting it on air.',
    order: 4,
  },
]

export const teamCopy = {
  photoPending: 'Photo coming soon',
}
