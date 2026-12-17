import type { InquiryChannel } from '#/types'

export const formCopy = {
  optional: 'Optional',
  choose: 'Choose one',
  greeting: 'Hello Think Mina,',
  channels: {
    whatsapp: 'Send on WhatsApp',
    email: 'Send by email',
  } satisfies Record<InquiryChannel, string>,
  privacy:
    'Your message opens in WhatsApp or your email app so you can check it before it is sent.',
  opened: {
    whatsapp: 'WhatsApp is open with your message. Press send to reach us.',
    email: 'Your email app is open with your message. Press send to reach us.',
  } satisfies Record<InquiryChannel, string>,
  fallback: 'Nothing opened? Message us directly:',
}

export const contactFields = {
  name: {
    id: 'name',
    name: 'name',
    label: 'Full name',
    type: 'text',
    required: true,
    autoComplete: 'name',
  },
  organisation: {
    id: 'organisation',
    name: 'organisation',
    label: 'Company or organisation',
    type: 'text',
    required: true,
    autoComplete: 'organization',
  },
  email: {
    id: 'email',
    name: 'email',
    label: 'Email',
    type: 'email',
    required: true,
    autoComplete: 'email',
  },
  phone: {
    id: 'phone',
    name: 'phone',
    label: 'Phone or WhatsApp',
    type: 'tel',
    required: true,
    autoComplete: 'tel',
    placeholder: '+220',
  },
} as const
