import { TeamPhoto } from '#/components/team/team-photo'
import type { TeamMember } from '#/types'

export function MemberCard({ member }: { member: TeamMember }) {
  return (
    <figure className="group flex flex-col gap-3">
      <TeamPhoto member={member} className="aspect-square rounded-2xl" />
      <figcaption>
        <span className="block text-sm font-semibold sm:text-base">
          {member.name}
        </span>
        <span className="block text-xs text-muted-foreground sm:text-sm">
          {member.role}
        </span>
      </figcaption>
    </figure>
  )
}
