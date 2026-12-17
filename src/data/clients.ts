import type { Client } from '#/types'

// Case study lines and photos come from the old site's "recent projects".
const clients: Array<Client> = [
  {
    id: 'wave',
    partnerId: 'wave',
    services: ['Market penetration', 'User retention'],
    order: 1,
    name: 'Wave Mobile Money',
    sector: 'Mobile money',
    caseStudy:
      'A market penetration and user retention campaign across The Gambia.',
    image: {
      src: '/images/work/wave-agent.webp',
      alt: 'A customer at a Wave Mobile Money agent kiosk',
      width: 749,
      height: 900,
    },
  },
  {
    id: 'aps-money',
    partnerId: 'aps-wallet',
    services: ['Market presence', 'User retention'],
    order: 2,
    name: 'APS Money',
    sector: 'Money transfer',
    caseStudy: 'Building market presence and keeping users coming back.',
    image: {
      src: '/images/work/aps-money.webp',
      alt: 'APS Money campaign artwork of a man sending money on his phone',
      width: 548,
      height: 672,
    },
  },
  {
    id: 'opticalia',
    partnerId: 'opticalia',
    services: ['Launch strategy', 'Public relations'],
    order: 3,
    name: 'Opticalia',
    sector: 'Eye care',
    caseStudy:
      'The launch of Opticalia’s first cataract surgery centre in The Gambia.',
    image: {
      src: '/images/work/opticalia.webp',
      alt: 'Reception area of the Opticalia centre',
      width: 548,
      height: 672,
    },
  },
  {
    id: 'smiling-coast-agro',
    order: 4,
    name: 'Smiling Coast Agro Processing',
    sector: 'Agro-processing',
  },
]

export async function getClients(): Promise<Array<Client>> {
  return [...clients].sort((a, b) => a.order - b.order)
}
