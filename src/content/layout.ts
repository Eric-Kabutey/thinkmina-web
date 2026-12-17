import type { ButtonLink, LinkItem } from '#/types'

export const ecosystemCopy = {
  label: 'Think Mina Group',
  overview: 'Overview',
  navLabel: 'Think Mina divisions',
}

// Divisions with two audiences show a switch in the header that links between their pages.
export interface AudienceSwitchContent {
  label: string
  options: Array<LinkItem>
}

export interface HeaderNav {
  pill?: string
  audiences?: AudienceSwitchContent
  links: Array<LinkItem>
  cta: ButtonLink
}

export const hubNav: HeaderNav = {
  links: [
    { id: 'divisions', label: 'Our divisions', href: '/#divisions' },
    { id: 'clients', label: 'Clients', href: '/#clients' },
    { id: 'about', label: 'Leadership', href: '/#about' },
    { id: 'contact', label: 'Contact', href: '/#contact' },
  ],
  cta: {
    id: 'partner',
    label: 'Partner with us',
    href: '/#contact',
    variant: 'primary',
  },
}

export const headerCopy = {
  home: 'Think Mina home',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
}

export const footerCopy = {
  blurb:
    'PR and marketing, media production, training and recruitment under one roof in The Gambia.',
  divisionsTitle: 'Divisions',
  companyTitle: 'Company',
  company: [
    { id: 'about', label: 'Leadership', href: '/#about' },
    { id: 'clients', label: 'Clients', href: '/#clients' },
    { id: 'testimonials', label: 'Testimonials', href: '/#testimonials' },
    { id: 'contact', label: 'Contact', href: '/#contact' },
  ] satisfies Array<LinkItem>,
  visitTitle: 'Visit us',
  hoursTitle: 'Opening hours',
  callTitle: 'Call us',
  rights: 'All rights reserved.',
}

export const divisionHeroCopy = {
  highlights: 'What we do',
}

export const notFoundCopy = {
  title: 'Page not found',
  body: 'This page may have moved. Start from our four divisions instead.',
  cta: {
    id: 'home',
    label: 'Back to Think Mina',
    href: '/',
    variant: 'primary',
  } satisfies ButtonLink,
}
