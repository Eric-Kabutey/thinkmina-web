/**
 * Reads the four divisions and a single division by slug.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getDivisionBySlug, getDivisions } from '#/data/divisions'
import { withErrorHandling } from '#/lib/errors'
import type { DivisionSlug } from '#/types'

export const divisionsKeys = {
  all: ['divisions'] as const,
  detail: (slug: DivisionSlug) => [...divisionsKeys.all, slug] as const,
}

const fetchDivisions = withErrorHandling(
  async () => getDivisions(),
  'Unable to load our divisions.',
)

const fetchDivision = withErrorHandling(
  async (slug: DivisionSlug) => getDivisionBySlug(slug),
  'Unable to load this division.',
)

export const divisionsQueryOptions = () =>
  queryOptions({
    queryKey: divisionsKeys.all,
    queryFn: fetchDivisions,
    staleTime: DEFAULT_STALE_TIME,
  })

export const divisionQueryOptions = (slug: DivisionSlug) =>
  queryOptions({
    queryKey: divisionsKeys.detail(slug),
    queryFn: () => fetchDivision(slug),
    staleTime: DEFAULT_STALE_TIME,
  })

export const useDivisionsQuery = () => useQuery(divisionsQueryOptions())

export const useDivisionQuery = (slug: DivisionSlug) =>
  useQuery(divisionQueryOptions(slug))
