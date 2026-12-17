/**
 * Reads the upcoming Academy cohorts.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getCohorts } from '#/data/cohorts'
import { withErrorHandling } from '#/lib/errors'

export const cohortsKeys = {
  all: ['cohorts'] as const,
}

const fetchCohorts = withErrorHandling(
  async () => getCohorts(),
  'Unable to load cohorts.',
)

export const cohortsQueryOptions = () =>
  queryOptions({
    queryKey: cohortsKeys.all,
    queryFn: fetchCohorts,
    staleTime: DEFAULT_STALE_TIME,
  })

export const useCohortsQuery = () => useQuery(cohortsQueryOptions())
