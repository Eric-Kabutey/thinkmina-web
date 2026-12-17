import { Reveal } from '#/components/common/reveal'
import { LeaderCard } from '#/components/team/leader-card'
import { MemberCard } from '#/components/team/member-card'
import type { TeamGroupContent } from '#/content/team'
import { cn } from '#/lib/utils'
import type { TeamMember } from '#/types'

// Stagger cap keeps the last cards in a long row from waiting too long to appear.
const MAX_STAGGER = 3

export function TeamGroup({
  group,
  members,
}: {
  group: TeamGroupContent
  members: Array<TeamMember>
}) {
  const isLeadership = group.id === 'leadership'

  return (
    <section
      id={group.id}
      aria-labelledby={`${group.id}-title`}
      className="grid scroll-mt-24 gap-8 border-t border-border pt-10 lg:grid-cols-[0.7fr_2fr] lg:gap-12"
    >
      <Reveal className="lg:sticky lg:top-24 lg:self-start">
        <h2
          id={`${group.id}-title`}
          className="font-display text-2xl font-normal tracking-tight sm:text-3xl"
        >
          {group.title}
        </h2>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
          {group.body}
        </p>
      </Reveal>
      <ul
        className={cn(
          'grid gap-x-4 gap-y-8 sm:gap-x-6',
          isLeadership ? 'sm:grid-cols-2' : 'grid-cols-2 md:grid-cols-4',
        )}
      >
        {members.map((member, index) => (
          <li key={member.id}>
            <Reveal delay={Math.min(index, MAX_STAGGER) * 0.08}>
              {isLeadership ? (
                <LeaderCard member={member} />
              ) : (
                <MemberCard member={member} />
              )}
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
