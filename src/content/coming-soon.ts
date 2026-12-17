import type { ButtonLink, DivisionSlug, Photo } from '#/types'

interface ComingSoonPage {
  pill: string
  seoTitle: string
  // Which office phone line answers WhatsApp for this division.
  line: string
  image: Photo
}

export const comingSoonCopy = {
  badge: 'Launching soon',
  title: ['We’re building something', 'worth the wait.'],
  body: 'This page is on its way. Until it launches, talk to us directly and we will help you today.',
  whatsapp: 'Message us on WhatsApp',
  enquiry: 'I would like to know more about',
  home: {
    id: 'home',
    label: 'Back to Think Mina',
    href: '/',
    variant: 'outline-light',
  } satisfies ButtonLink,
  comingTitle: 'What’s coming',
  emailLead: 'Prefer email?',
  seoDescription:
    'This Think Mina page is launching soon. Contact us on WhatsApp or by email in the meantime.',
  pages: {
    agency: {
      pill: 'Agency',
      seoTitle: 'PR & Marketing — Coming Soon',
      line: 'general',
      image: {
        src: '/images/divisions/agency-wave-campaign.webp',
        alt: 'Think Mina team on a Wave Mobile Money campaign',
        width: 1400,
        height: 1050,
      },
    },
    media: {
      pill: 'Media',
      seoTitle: 'Think Mina Media — Coming Soon',
      line: 'media',
      image: {
        src: '/images/media/beach-shoot.webp',
        alt: 'TMM crew filming on a beach',
        width: 1200,
        height: 900,
      },
    },
    academy: {
      pill: 'Academy',
      seoTitle: 'Think Mina Academy — Coming Soon',
      line: 'general',
      image: {
        src: '/images/divisions/academy-session.webp',
        alt: 'A Think Mina working session around a meeting table',
        width: 1400,
        height: 1050,
      },
    },
    talent: {
      pill: 'Talent',
      seoTitle: 'Talent & Staffing — Coming Soon',
      line: 'general',
      image: {
        src: '/images/divisions/talent-team.webp',
        alt: 'The Think Mina team in branded blue shirts',
        width: 1280,
        height: 852,
      },
    },
  } satisfies Record<DivisionSlug, ComingSoonPage>,
}
