import { TeamPhoto } from '#/components/team/team-photo'
import type { TeamMember } from '#/types'

// Founders get a tall portrait with the name card floating over it, like the hub's CEO portrait.
export function LeaderCard({ member }: { member: TeamMember }) {
  return (
    <figure className="group relative">
      <TeamPhoto member={member} className="aspect-4/5 rounded-3xl" />
      <figcaption className="absolute right-4 bottom-4 left-4 rounded-2xl bg-card/95 px-4 py-3 shadow-soft backdrop-blur">
        <span className="block font-semibold">{member.name}</span>
        <span className="block text-sm text-muted-foreground">
          {member.role}
        </span>
      </figcaption>
    </figure>
  )
}
