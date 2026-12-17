import type { Leader } from '#/types'

const leaders: Array<Leader> = [
  {
    id: 'ceo',
    // Name, role and photo from the old site's team page (thinkmina.com/meet-out-team).
    name: 'Fatima Jallow',
    role: 'Founder & CEO, Think Mina',
    image: {
      src: '/images/people/fatima-jallow.webp',
      alt: 'Fatima Jallow, founder and CEO of Think Mina, at her desk',
      width: 400,
      height: 400,
    },
    // Draft quote: replace with words Fatima approves.
    quote:
      'We do not measure success by how loud a campaign is. We measure it by what changes for people: the customer who finally hears about a product they needed, and the graduate who lands their first job.',
  },
]

export async function getLeaders(): Promise<Array<Leader>> {
  return leaders
}
