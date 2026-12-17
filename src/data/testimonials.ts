import type { Testimonial } from '#/types'

// Placeholder quotes: replace with approved client testimonials before launch.
const testimonials: Array<Testimonial> = [
  {
    id: 'launch',
    order: 1,
    quote:
      'Think Mina took our product from research to launch day. They found the audience we were missing and kept them engaged long after the launch.',
    author: 'Marketing lead',
    role: 'Financial services client',
  },
  {
    id: 'recruitment',
    order: 2,
    quote:
      'We needed a full team in weeks, not months. Their recruitment team understood the roles, screened properly and stayed with us through onboarding.',
    author: 'Operations manager',
    role: 'Healthcare client',
  },
  {
    id: 'media',
    order: 3,
    quote:
      'From the event run-sheet to the final video, TMM handled everything. Our guests remembered the day and the film is still working for us.',
    author: 'Communications officer',
    role: 'Agro-processing client',
  },
]

export async function getTestimonials(): Promise<Array<Testimonial>> {
  return [...testimonials].sort((a, b) => a.order - b.order)
}
