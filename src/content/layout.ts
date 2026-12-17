import type { ButtonLink, LinkItem } from '#/types'

export const ecosystemCopy = {
  label: 'Think Mina Group',
  overview: 'Overview',
  navLabel: 'Think Mina divisions',
}

// Sister divisions (PR & Marketing, Media) show a switch in the header that links between them.
export interface DivisionSwitchContent {
  label: string
  options: Array<LinkItem>
}

export interface HeaderNav {
  pill?: string
  divisionSwitch?: DivisionSwitchContent
  links: Array<LinkItem>
  cta: ButtonLink
}

export const hubNav: HeaderNav = {
  links: [
    { id: 'divisions', label: 'Our divisions', href: '/#divisions' },
    { id: 'work', label: 'Our work', href: '/#work' },
    { id: 'about', label: 'Leadership', href: '/#about' },
    { id: 'team', label: 'Our team', href: '/team' },
    { id: 'contact', label: 'Contact', href: '/#contact' },
  ],
  cta: {
    id: 'partner',
    label: 'Partner with us',
    href: '/#contact',
    variant: 'primary',
  },
}

export const agencyMediaSwitch: DivisionSwitchContent = {
  label: 'Switch division',
  options: [
    { id: 'agency', label: 'PR & Marketing', href: '/agency' },
    { id: 'media', label: 'Media', href: '/media' },
  ],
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
    { id: 'team', label: 'Our team', href: '/team' },
    { id: 'work', label: 'Our work', href: '/#work' },
    { id: 'clients', label: 'Clients', href: '/#clients' },
    { id: 'pricing', label: 'Packages', href: '/#pricing' },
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
