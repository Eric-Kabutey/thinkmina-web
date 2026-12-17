import type { Production } from '#/types'

// Think Mina Media stills from the old site's media library.
const productions: Array<Production> = [
  {
    id: 'beach-shoot',
    order: 1,
    caption: 'On set for a beach commercial',
    image: {
      src: '/images/media/beach-shoot.webp',
      alt: 'TMM crew filming on a beach with a camera rig',
      width: 1200,
      height: 900,
    },
  },
  {
    id: 'fatima-khadi-show',
    order: 2,
    caption: 'Presenter-led street content',
    image: {
      src: '/images/media/fatima-khadi-show.webp',
      alt: 'Two presenters filming a segment on a busy street',
      width: 900,
      height: 1200,
    },
  },
  {
    id: 'tamala-aerial',
    order: 3,
    caption: 'Drone footage for hospitality',
    image: {
      src: '/images/media/tamala-aerial.webp',
      alt: 'Aerial view of a beach resort with a pool and palm trees',
      width: 600,
      height: 600,
    },
  },
  {
    id: 'street-show',
    order: 6,
    caption: 'Market vox pops',
    image: {
      src: '/images/media/street-show.webp',
      alt: 'A presenter interviewing food vendors at a market stall',
      width: 1200,
      height: 900,
    },
  },
  {
    id: 'khadi-show',
    order: 4,
    caption: 'Studio-quality talk segments',
    image: {
      src: '/images/media/khadi-show.webp',
      alt: 'Two presenters in teal outfits speaking to camera',
      width: 600,
      height: 600,
    },
  },
  {
    id: 'town-aerial',
    order: 5,
    caption: 'Aerial city coverage',
    image: {
      src: '/images/media/town-aerial.webp',
      alt: 'Aerial view of a busy Gambian town centre',
      width: 600,
      height: 600,
    },
  },
]

export async function getProductions(): Promise<Array<Production>> {
  return [...productions].sort((a, b) => a.order - b.order)
}
