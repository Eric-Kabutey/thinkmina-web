/**
 * Reads the full Think Mina team.
 * @author Joseph Nartey
 */
import { queryOptions, useQuery } from '@tanstack/react-query'
import { DEFAULT_STALE_TIME } from '#/constants'
import { getTeam } from '#/data/team'
import { withErrorHandling } from '#/lib/errors'

export const teamKeys = {
  all: ['team'] as const,
}

const fetchTeam = withErrorHandling(
  async () => getTeam(),
  'Unable to load the team.',
)

export const teamQueryOptions = () =>
  queryOptions({
    queryKey: teamKeys.all,
    queryFn: fetchTeam,
    staleTime: DEFAULT_STALE_TIME,
  })

export const useTeamQuery = () => useQuery(teamQueryOptions())
