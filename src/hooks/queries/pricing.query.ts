/**
 * Reads the service packages shown in the pricing list.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getPricing } from '#/data/pricing'
import { withErrorHandling } from '#/lib/errors'

export const pricingKeys = {
  all: ['pricing'] as const,
}

const fetchPricing = withErrorHandling(
  async () => getPricing(),
  'Unable to load packages.',
)

export const pricingQueryOptions = () =>
  queryOptions({
    queryKey: pricingKeys.all,
    queryFn: fetchPricing,
    staleTime: DEFAULT_STALE_TIME,
  })

export const usePricingQuery = () => useQuery(pricingQueryOptions())
