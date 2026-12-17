import type { Division, DivisionSlug } from '#/types'

const divisions: Array<Division> = [
  {
    id: 'agency',
    slug: 'agency',
    order: 1,
    number: '01',
    name: 'Think Mina PR & Marketing',
    shortName: 'PR & Marketing',
    tagline: 'Brand positioning, market entry and growth campaigns',
    summary:
      'We turn market intelligence into customers through PR, digital strategy, product launches and corporate events.',
    enterLabel: 'Enter PR & Marketing',
  },
  {
    id: 'media',
    slug: 'media',
    order: 2,
    number: '02',
    name: 'Think Mina Media (TMM)',
    shortName: 'Media',
    tagline: 'Commercial film, documentaries and event production',
    summary:
      'Our production studio for TV commercials, impact documentaries, photography and multi-camera live coverage.',
    enterLabel: 'Enter Think Mina Media',
  },
  {
    id: 'academy',
    slug: 'academy',
    order: 3,
    number: '03',
    name: 'Think Mina Academy',
    shortName: 'Academy',
    tagline: 'Corporate training, digital bootcamps and career readiness',
    summary:
      'Practical, instructor-led programmes that close the gap between the classroom and the workplace.',
    enterLabel: 'Enter the Academy',
  },
  {
    id: 'talent',
    slug: 'talent',
    order: 4,
    number: '04',
    name: 'Think Mina Talent & Staffing',
    shortName: 'Talent',
    tagline: 'Recruitment, executive search and managed staffing',
    summary:
      'End-to-end talent sourcing and staffing that connects organisations with vetted, job-ready professionals.',
    enterLabel: 'Enter Talent & Staffing',
  },
]

export async function getDivisions(): Promise<Array<Division>> {
  return [...divisions].sort((a, b) => a.order - b.order)
}

export async function getDivisionBySlug(
  slug: DivisionSlug,
): Promise<Division | null> {
  return divisions.find((division) => division.slug === slug) ?? null
}
