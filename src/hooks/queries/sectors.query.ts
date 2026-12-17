/**
 * Reads the sectors Think Mina serves.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getSectors } from '#/data/sectors'
import { withErrorHandling } from '#/lib/errors'

export const sectorsKeys = {
  all: ['sectors'] as const,
}

const fetchSectors = withErrorHandling(
  async () => getSectors(),
  'Unable to load sectors.',
)

export const sectorsQueryOptions = () =>
  queryOptions({
    queryKey: sectorsKeys.all,
    queryFn: fetchSectors,
    staleTime: DEFAULT_STALE_TIME,
  })

export const useSectorsQuery = () => useQuery(sectorsQueryOptions())
