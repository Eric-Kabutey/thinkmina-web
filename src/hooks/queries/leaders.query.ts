/**
 * Reads the leadership team.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getLeaders } from '#/data/leaders'
import { withErrorHandling } from '#/lib/errors'

export const leadersKeys = {
  all: ['leaders'] as const,
}

const fetchLeaders = withErrorHandling(
  async () => getLeaders(),
  'Unable to load leaders.',
)

export const leadersQueryOptions = () =>
  queryOptions({
    queryKey: leadersKeys.all,
    queryFn: fetchLeaders,
    staleTime: DEFAULT_STALE_TIME,
  })

export const useLeadersQuery = () => useQuery(leadersQueryOptions())
