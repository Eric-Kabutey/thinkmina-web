/**
 * Reads the testimonials shown on the home page.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getTestimonials } from '#/data/testimonials'
import { withErrorHandling } from '#/lib/errors'

export const testimonialsKeys = {
  all: ['testimonials'] as const,
}

const fetchTestimonials = withErrorHandling(
  async () => getTestimonials(),
  'Unable to load testimonials.',
)

export const testimonialsQueryOptions = () =>
  queryOptions({
    queryKey: testimonialsKeys.all,
    queryFn: fetchTestimonials,
    staleTime: DEFAULT_STALE_TIME,
  })

export const useTestimonialsQuery = () => useQuery(testimonialsQueryOptions())
