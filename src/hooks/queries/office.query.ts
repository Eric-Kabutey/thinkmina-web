/**
 * Reads the office address, phone lines and opening hours.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getOffice } from '#/data/office'
import { withErrorHandling } from '#/lib/errors'

export const officeKeys = {
  all: ['office'] as const,
}

const fetchOffice = withErrorHandling(
  async () => getOffice(),
  'Unable to load contact details.',
)

export const officeQueryOptions = () =>
  queryOptions({
    queryKey: officeKeys.all,
    queryFn: fetchOffice,
    staleTime: DEFAULT_STALE_TIME,
  })

export const useOfficeQuery = () => useQuery(officeQueryOptions())
