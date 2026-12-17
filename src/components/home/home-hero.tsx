import { BackgroundVideo } from '#/components/common/background-video'
import { Container } from '#/components/common/container'
import { HeroActions } from '#/components/common/hero-actions'
import { HeroBadge } from '#/components/common/hero-badge'
import { HeroChips } from '#/components/common/hero-chips'
import { HeroOrbits } from '#/components/common/hero-orbits'
import { Reveal } from '#/components/common/reveal'
import { HERO_ID } from '#/constants'
import { heroCopy } from '#/content/hub'
import { useDivisionsQuery } from '#/hooks/queries/divisions.query'
import { cn } from '#/lib/utils'

// The reel fills the hero and runs up under the clear header (-mt-16); svh keeps phones from jumping.
// The orbits, pulsing badge and division tags borrow the coming-soon look (on trial on the hub).
export function HomeHero() {
  const { data: divisions = [] } = useDivisionsQuery()

  return (
    <BackgroundVideo
      id={HERO_ID}
      className="-mt-16 flex min-h-[calc(100svh-2.25rem)] items-center"
    >
      <span className="pointer-events-none absolute inset-0 bg-cinema/60" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-cinema/70 to-transparent" />
      <HeroOrbits />
      <Container className="relative flex flex-col items-center pt-40 pb-24 text-center text-white sm:pt-44 sm:pb-32">
        <Reveal>
          <HeroBadge>{heroCopy.badge}</HeroBadge>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-6 font-display text-5xl leading-[0.98] font-normal tracking-tight sm:text-7xl lg:text-[5.5rem]">
            {heroCopy.title.map((line, index) => (
              <span
                key={line}
                className={cn('block', index > 0 && 'font-light text-white/90')}
              >
                {line}
              </span>
            ))}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
            {heroCopy.body}
          </p>
        </Reveal>
        <Reveal delay={0.3} className="flex w-full justify-center">
          <HeroActions actions={heroCopy.actions} />
        </Reveal>
        {divisions.length > 0 && (
          <Reveal delay={0.4}>
            <HeroChips
              title={heroCopy.divisionsTitle}
              items={divisions.map((division) => ({
                id: division.id,
                label: division.shortName,
                href: `/${division.slug}`,
                division: division.slug,
              }))}
            />
          </Reveal>
        )}
      </Container>
    </BackgroundVideo>
  )
}
