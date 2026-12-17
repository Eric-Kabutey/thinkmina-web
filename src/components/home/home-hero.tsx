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
      className="-mt-16 flex min-h-[80svh] items-end sm:items-center"
    >
      <span className="pointer-events-none absolute inset-0 bg-cinema/25 sm:bg-cinema/60" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-cinema/70 to-transparent max-sm:hidden" />
      <HeroOrbits />
      <Container className="relative flex flex-col items-start pt-40 pb-12 text-left text-white sm:items-center sm:pt-44 sm:pb-32 sm:text-center">
        <Reveal className="max-sm:hidden">
          <HeroBadge>{heroCopy.badge}</HeroBadge>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display text-[2.6rem] leading-[1.08] sm:mt-6 sm:text-7xl sm:leading-[0.98] font-normal tracking-tight sm:text-7xl lg:text-[5.5rem]">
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
          <p className="mt-4 max-w-lg text-lg leading-snug text-white/65 sm:mx-auto sm:mt-6 sm:leading-relaxed sm:text-white/80">
            <span className="sm:hidden">{heroCopy.summary}</span>
            <span className="max-sm:hidden">{heroCopy.body}</span>
          </p>
        </Reveal>
        <Reveal
          delay={0.3}
          className="max-sm:order-last sm:flex sm:w-full sm:justify-center"
        >
          <HeroActions actions={heroCopy.actions} compact />
        </Reveal>
        {divisions.length > 0 && (
          <Reveal delay={0.4} className="w-full sm:w-auto">
            <HeroChips
              title={heroCopy.divisionsTitle}
              compact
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
