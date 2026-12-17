import { Container } from '#/components/common/container'
import { Photo } from '#/components/common/photo'
import { Reveal } from '#/components/common/reveal'
import { teamHeroCopy } from '#/content/team'
import type { TeamMember } from '#/types'

// A short face stack previews the team before the full grid.
const STACK_SIZE = 5

export function TeamHero({ members }: { members: Array<TeamMember> }) {
  const faces = members.filter((member) => member.image).slice(0, STACK_SIZE)

  return (
    <section className="hero-wash bg-surface pt-16 pb-16 sm:pt-24 sm:pb-20">
      <Container>
        <Reveal className="flex max-w-3xl flex-col gap-5">
          <p className="text-sm font-medium text-accent-ink">
            {teamHeroCopy.eyebrow}
          </p>
          <h1 className="font-display text-4xl leading-[1.05] font-normal tracking-tight text-balance sm:text-6xl">
            {teamHeroCopy.title}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {teamHeroCopy.body}
          </p>
          {members.length > 0 && (
            <div className="mt-3 flex items-center gap-4">
              <div className="flex -space-x-3">
                {faces.map(
                  (member) =>
                    member.image && (
                      <span
                        key={member.id}
                        className="size-11 overflow-hidden rounded-full border-2 border-background bg-surface"
                      >
                        <Photo
                          image={{ ...member.image, alt: '' }}
                          priority
                          className="object-[50%_25%]"
                        />
                      </span>
                    ),
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {members.length}
                </span>{' '}
                {teamHeroCopy.countLabel}
              </p>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
