import type { Office } from '#/types'

// From public listings via the Gemini research; the client confirms every line before launch.
// WhatsApp numbers are the mobile-looking lines and must be confirmed as WhatsApp accounts.
const office: Office = {
  legalName: 'Think Mina Ltd.',
  address: 'Bijilo',
  locality: 'Bijilo',
  country: 'The Gambia',
  email: 'info.thinkmina@gmail.com',
  phones: [
    {
      id: 'general',
      label: 'General enquiries',
      numbers: ['+220 212 3917', '+220 204 6147', '+220 712 4444'],
      whatsapp: '+220 712 4444',
    },
    {
      id: 'media',
      label: 'Media & events desk',
      numbers: ['+220 204 5382', '+220 370 6711'],
      whatsapp: '+220 370 6711',
    },
  ],
  hours: [
    {
      id: 'weekdays',
      days: 'Monday – Friday',
      time: '9:00 – 17:00',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
    {
      id: 'saturday',
      days: 'Saturday',
      time: '9:00 – 13:00',
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '13:00',
    },
    {
      id: 'sunday',
      days: 'Sunday',
      time: 'Closed',
      dayOfWeek: ['Sunday'],
    },
  ],
}

export async function getOffice(): Promise<Office> {
  return office
}
