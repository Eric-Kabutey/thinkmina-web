/**
 * Reads the clients shown on the home page.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getClients } from '#/data/clients'
import { withErrorHandling } from '#/lib/errors'

export const clientsKeys = {
  all: ['clients'] as const,
}

const fetchClients = withErrorHandling(
  async () => getClients(),
  'Unable to load clients.',
)

export const clientsQueryOptions = () =>
  queryOptions({
    queryKey: clientsKeys.all,
    queryFn: fetchClients,
    staleTime: DEFAULT_STALE_TIME,
  })

export const useClientsQuery = () => useQuery(clientsQueryOptions())
