/**
 * Reads what a division offers, in display order.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getCapabilities } from '#/data/capabilities'
import { withErrorHandling } from '#/lib/errors'
import type { DivisionSlug } from '#/types'

export const capabilitiesKeys = {
  all: ['capabilities'] as const,
  division: (slug: DivisionSlug) => [...capabilitiesKeys.all, slug] as const,
}

const fetchCapabilities = withErrorHandling(
  async (slug: DivisionSlug) => getCapabilities(slug),
  'Unable to load these services.',
)

export const capabilitiesQueryOptions = (slug: DivisionSlug) =>
  queryOptions({
    queryKey: capabilitiesKeys.division(slug),
    queryFn: () => fetchCapabilities(slug),
    staleTime: DEFAULT_STALE_TIME,
  })

export const useCapabilitiesQuery = (slug: DivisionSlug) =>
  useQuery(capabilitiesQueryOptions(slug))
