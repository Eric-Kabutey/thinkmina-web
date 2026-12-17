import type { Partner } from '#/types'

// Logos from the old site's "Our clients" page, trimmed and resized; never upscaled.
const partners: Array<Partner> = [
  {
    id: 'air-france',
    order: 1,
    name: 'Air France',
    logo: {
      src: '/images/partners/air-france.webp',
      alt: 'Air France logo',
      width: 304,
      height: 240,
    },
  },
  {
    id: 'wave',
    order: 2,
    name: 'Wave',
    logo: {
      src: '/images/partners/wave.webp',
      alt: 'Wave logo',
      width: 242,
      height: 113,
    },
  },
  {
    id: 'aps-wallet',
    order: 3,
    name: 'APS Wallet',
    logo: {
      src: '/images/partners/aps-wallet.webp',
      alt: 'APS Wallet logo',
      width: 356,
      height: 240,
    },
  },
  {
    id: 'opticalia',
    order: 4,
    name: 'Opticalia',
    logo: {
      src: '/images/partners/opticalia.webp',
      alt: 'Opticalia logo',
      width: 318,
      height: 98,
    },
  },
  {
    id: 'bloom-bank-africa',
    order: 5,
    name: 'Bloom Bank Africa',
    logo: {
      src: '/images/partners/bloom-bank-africa.webp',
      alt: 'Bloom Bank Africa logo',
      width: 480,
      height: 85,
    },
  },
  {
    id: 'tropic-shopping-centre',
    order: 6,
    name: 'Tropic Shopping Centre',
    logo: {
      src: '/images/partners/tropic-shopping-centre.webp',
      alt: 'Tropic Shopping Centre logo',
      width: 350,
      height: 161,
    },
  },
  {
    id: 'unique-group',
    order: 7,
    name: 'Unique Group',
    logo: {
      src: '/images/partners/unique-group.webp',
      alt: 'Unique Group logo',
      width: 480,
      height: 162,
    },
  },
  {
    id: 'gtsc',
    order: 8,
    name: 'Gambia Transport Service Company',
    logo: {
      src: '/images/partners/gtsc.webp',
      alt: 'Gambia Transport Service Company logo',
      width: 268,
      height: 83,
    },
  },
  {
    id: 'kombo-beach',
    order: 9,
    name: 'Kombo Beach',
    logo: {
      src: '/images/partners/kombo-beach.webp',
      alt: 'Kombo Beach logo',
      width: 177,
      height: 240,
    },
  },
  {
    id: 'tamala-beach-resort',
    order: 10,
    name: 'Tamala Beach Resort',
    logo: {
      src: '/images/partners/tamala-beach-resort.webp',
      alt: 'Tamala Beach Resort logo',
      width: 274,
      height: 240,
    },
  },
  {
    id: 'balafon-beach-resort',
    order: 11,
    name: 'Balafon Beach Resort',
    logo: {
      src: '/images/partners/balafon-beach-resort.webp',
      alt: 'Balafon Beach Resort logo',
      width: 315,
      height: 178,
    },
  },
  {
    id: 'jah-water',
    order: 12,
    name: 'Jah Water',
    logo: {
      src: '/images/partners/jah-water.webp',
      alt: 'Jah Water logo',
      width: 480,
      height: 173,
    },
  },
  {
    id: 'prime-ice-water',
    order: 13,
    name: 'Prime Ice Water',
    logo: {
      src: '/images/partners/prime-ice-water.webp',
      alt: 'Prime Ice Water logo',
      width: 402,
      height: 187,
    },
  },
  {
    id: 'ej-investments',
    order: 14,
    name: 'EJ Investments Group',
    logo: {
      src: '/images/partners/ej-investments.webp',
      alt: 'EJ Investments Group logo',
      width: 275,
      height: 240,
    },
  },
  {
    id: 'blue-finn',
    order: 15,
    name: 'Blue Finn Company',
    logo: {
      src: '/images/partners/blue-finn.webp',
      alt: 'Blue Finn Company logo',
      width: 332,
      height: 240,
    },
  },
  {
    id: 'sofax',
    order: 16,
    name: 'Sofax',
    logo: {
      src: '/images/partners/sofax.webp',
      alt: 'Sofax logo',
      width: 480,
      height: 201,
    },
  },
  {
    id: 'kaba-girl',
    order: 17,
    name: 'Kaba Girl',
    logo: {
      src: '/images/partners/kaba-girl.webp',
      alt: 'Kaba Girl logo',
      width: 241,
      height: 240,
    },
  },
  {
    id: 'i-care-optics',
    order: 18,
    name: 'I-Care Optics',
    logo: {
      src: '/images/partners/i-care-optics.webp',
      alt: 'I-Care Optics logo',
      width: 190,
      height: 148,
    },
  },
  {
    id: 'gk-electronics',
    order: 19,
    name: 'GK Electronics & Solar',
    logo: {
      src: '/images/partners/gk-electronics.webp',
      alt: 'GK Electronics & Solar logo',
      width: 188,
      height: 55,
    },
  },
  {
    id: 'five-star-architects',
    order: 20,
    name: 'Five Star Architects',
    logo: {
      src: '/images/partners/five-star-architects.webp',
      alt: 'Five Star Architects logo',
      width: 242,
      height: 231,
    },
  },
]

export async function getPartners(): Promise<Array<Partner>> {
  return [...partners].sort((a, b) => a.order - b.order)
}
