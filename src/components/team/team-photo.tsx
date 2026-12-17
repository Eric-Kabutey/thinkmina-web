import { Icon } from '#/components/common/icon'
import { Photo } from '#/components/common/photo'
import { teamCopy } from '#/content/team'
import { cn } from '#/lib/utils'
import type { TeamMember } from '#/types'

export function TeamPhoto({
  member,
  className,
}: {
  member: TeamMember
  className?: string
}) {
  return (
    <div className={cn('overflow-hidden bg-surface', className)}>
      {member.image ? (
        <Photo
          image={member.image}
          className="object-[50%_25%] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="grid size-full place-items-center text-muted-foreground">
          <span className="flex flex-col items-center gap-2">
            <Icon name="user" className="size-8" strokeWidth={1.5} />
            <span className="text-xs">{teamCopy.photoPending}</span>
          </span>
        </div>
      )}
    </div>
  )
}
