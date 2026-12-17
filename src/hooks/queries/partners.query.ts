/**
 * Reads the partner logos shown on the home page.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getPartners } from '#/data/partners'
import { withErrorHandling } from '#/lib/errors'

export const partnersKeys = {
  all: ['partners'] as const,
}

const fetchPartners = withErrorHandling(
  async () => getPartners(),
  'Unable to load our partners.',
)

export const partnersQueryOptions = () =>
  queryOptions({
    queryKey: partnersKeys.all,
    queryFn: fetchPartners,
    staleTime: DEFAULT_STALE_TIME,
  })

export const usePartnersQuery = () => useQuery(partnersQueryOptions())
