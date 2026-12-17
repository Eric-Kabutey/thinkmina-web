import { Container } from '#/components/common/container'
import { QueryState } from '#/components/common/query-state'
import { TeamGroup } from '#/components/team/team-group'
import { teamGroups } from '#/content/team'
import { useTeamQuery } from '#/hooks/queries/team.query'

export function TeamDirectory() {
  const query = useTeamQuery()

  return (
    <div className="py-16 sm:py-24">
      <Container className="flex flex-col gap-16 sm:gap-20">
        <QueryState query={query} isEmpty={(team) => team.length === 0}>
          {(team) =>
            [...teamGroups]
              .sort((a, b) => a.order - b.order)
              .map((group) => {
                const members = team.filter(
                  (member) => member.group === group.id,
                )
                return members.length > 0 ? (
                  <TeamGroup key={group.id} group={group} members={members} />
                ) : null
              })
          }
        </QueryState>
      </Container>
    </div>
  )
}
