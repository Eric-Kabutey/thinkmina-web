import type { TeamMember } from '#/types'

// Names, roles and photos from the old site's team page (thinkmina.com/meet-out-team).
// Groups are inferred from each role; confirm with the client.
const team: Array<TeamMember> = [
  {
    id: 'fatima-jallow',
    name: 'Fatima Jallow',
    role: 'Founder & CEO',
    group: 'leadership',
    image: {
      src: '/images/people/fatima-jallow.webp',
      alt: 'Fatima Jallow, founder and CEO of Think Mina, at her desk',
      width: 400,
      height: 400,
    },
    order: 1,
  },
  {
    id: 'ismaila-sarr',
    name: 'Ismaila Sarr',
    role: 'Co-Founder & Managing Director',
    group: 'leadership',
    image: {
      src: '/images/people/ismaila-sarr.webp',
      alt: 'Ismaila Sarr, co-founder and managing director of Think Mina, in a blue suit',
      width: 400,
      height: 400,
    },
    order: 2,
  },
  {
    id: 'osman-fofanah',
    name: 'Osman Fofanah',
    role: 'Office Manager',
    group: 'operations',
    image: {
      src: '/images/people/osman-fofanah.webp',
      alt: 'Osman Fofanah, office manager at Think Mina, in the office',
      width: 400,
      height: 400,
    },
    order: 3,
  },
  {
    id: 'fatu-sallah',
    name: 'Fatu Sallah',
    role: 'Admin',
    group: 'operations',
    image: {
      src: '/images/people/fatu-sallah.webp',
      alt: 'Fatu Sallah, admin at Think Mina, at a desk with a Think Mina laptop',
      width: 400,
      height: 400,
    },
    order: 4,
  },
  {
    id: 'habbie-njie',
    name: 'Habbie Njie',
    role: 'Assistant Admin',
    group: 'operations',
    image: {
      src: '/images/people/habbie-njie.webp',
      alt: 'Habbie Njie, assistant admin at Think Mina',
      width: 400,
      height: 400,
    },
    order: 5,
  },
  {
    id: 'yamundaw',
    name: 'Yamundaw',
    role: 'Receptionist',
    group: 'operations',
    image: {
      src: '/images/people/yamundaw.webp',
      alt: 'Yamundaw, receptionist at Think Mina, on the phone',
      width: 400,
      height: 400,
    },
    order: 6,
  },
  {
    id: 'khadija-jallow',
    name: 'Khadija Jallow',
    role: 'Digital Marketing',
    group: 'marketing',
    image: {
      src: '/images/people/khadija-jallow.webp',
      alt: 'Khadija Jallow, digital marketing at Think Mina',
      width: 400,
      height: 400,
    },
    order: 7,
  },
  {
    id: 'fatima-ceesay',
    name: 'Fatima Ceesay',
    role: 'Content Creator',
    group: 'marketing',
    image: {
      src: '/images/people/fatima-ceesay.webp',
      alt: 'Fatima Ceesay, content creator at Think Mina',
      width: 400,
      height: 400,
    },
    order: 8,
  },
  {
    id: 'zainab-hydara',
    name: 'Zainab Hydara',
    role: 'PR & Sales',
    group: 'marketing',
    image: {
      src: '/images/people/zainab-hydara.webp',
      alt: 'Zainab Hydara, PR and sales at Think Mina',
      width: 400,
      height: 400,
    },
    order: 9,
  },
  {
    id: 'aisha-sanyang',
    name: 'Aisha Sanyang',
    role: 'Production Manager',
    group: 'production',
    image: {
      src: '/images/people/aisha-sanyang.webp',
      alt: 'Aisha Sanyang, production manager at Think Mina Media',
      width: 400,
      height: 400,
    },
    order: 10,
  },
  {
    id: 'aziz-pouye',
    name: 'Aziz Pouye',
    role: 'Director of Photography',
    group: 'production',
    image: {
      src: '/images/people/aziz-pouye.webp',
      alt: 'Aziz Pouye, director of photography at Think Mina Media',
      width: 400,
      height: 400,
    },
    order: 11,
  },
  {
    id: 'muhammad-wilson',
    name: 'Muhammad Wilson',
    role: 'Director of Photography',
    group: 'production',
    image: {
      src: '/images/people/muhammad-wilson.webp',
      alt: 'Muhammad Wilson, director of photography at Think Mina Media, holding a camera',
      width: 400,
      height: 400,
    },
    order: 12,
  },
  {
    id: 'gibi-sowe',
    name: 'Gibi Sowe',
    role: 'Logistics',
    group: 'production',
    image: {
      src: '/images/people/gibi-sowe.webp',
      alt: 'Gibi Sowe, logistics at Think Mina Media',
      width: 400,
      height: 400,
    },
    order: 13,
  },
]

export async function getTeam(): Promise<Array<TeamMember>> {
  return [...team].sort((a, b) => a.order - b.order)
}
