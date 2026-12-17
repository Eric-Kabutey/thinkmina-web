import type { IconName, VideoSource } from '#/types'

// Labels drawn inside the division illustrations; purely decorative.
export const visualCopy = {
  time: '9:41',
  agency: {
    back: { title: 'Market research', tag: 'Week 1' },
    front: {
      title: 'Product launch campaign',
      subtitle: 'Target market: urban, 18–35',
      tag: 'Week 3',
      priority: 'High priority',
    },
    next: 'Retention',
  },
  media: {
    film: { label: 'TMM · Brand film', title: 'Launch commercial' },
    rows: [
      {
        id: 'coverage',
        icon: 'video' as IconName,
        label: 'Event coverage',
        meta: 'Multi-camera',
      },
      {
        id: 'photo',
        icon: 'sparkles' as IconName,
        label: 'Social cut-downs',
        meta: '6 × 15s',
      },
    ],
  },
  academy: {
    label: 'Bootcamp',
    title: 'Digital marketing',
    progress: 'Session 3 of 4',
    sessions: [
      { id: 's1', label: 'Social media strategy', done: true },
      { id: 's2', label: 'Content creation', done: true },
      { id: 's3', label: 'Paid ads', done: false },
      { id: 's4', label: 'Campaign analytics', done: false },
    ],
  },
  talent: {
    greeting: 'Good morning',
    title: 'Open roles',
    stats: [
      { id: 'applied', label: 'Applied', value: '24' },
      { id: 'screened', label: 'Screened', value: '9' },
      { id: 'hired', label: 'Hired', value: '2' },
    ],
    listTitle: 'Shortlist',
    candidates: [
      { id: 'c1', role: 'Sales executive', done: true },
      { id: 'c2', role: 'Brand designer', done: true },
      { id: 'c3', role: 'Field supervisor', done: false },
    ],
    chip: { label: 'Interview', value: '10:30' },
  },
}

// The TMM reel from the old site's hero, re-encoded: 720p for larger screens, 360p for phones.
export const reelCopy = {
  poster: '/video/tmm-reel-poster.webp',
  large: [
    { src: '/video/tmm-reel-720.webm', type: 'video/webm' },
    { src: '/video/tmm-reel-720.mp4', type: 'video/mp4' },
  ] satisfies Array<VideoSource>,
  small: [
    { src: '/video/tmm-reel-360.mp4', type: 'video/mp4' },
  ] satisfies Array<VideoSource>,
  label: 'Think Mina Media reel',
  caption: 'The Think Mina team at work',
  play: 'Play video',
  pause: 'Pause video',
}
