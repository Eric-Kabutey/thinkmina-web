/**
 * Reads the Think Mina Media production stills for the gallery.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getProductions } from '#/data/productions'
import { withErrorHandling } from '#/lib/errors'

export const productionsKeys = {
  all: ['productions'] as const,
}

const fetchProductions = withErrorHandling(
  async () => getProductions(),
  'Unable to load our productions.',
)

export const productionsQueryOptions = () =>
  queryOptions({
    queryKey: productionsKeys.all,
    queryFn: fetchProductions,
    staleTime: DEFAULT_STALE_TIME,
  })

export const useProductionsQuery = () => useQuery(productionsQueryOptions())
