import { BackgroundVideo } from '#/components/common/background-video'
import { Container } from '#/components/common/container'
import { HeroActions } from '#/components/common/hero-actions'
import { HeroBackdrop } from '#/components/common/hero-backdrop'
import { HeroBadge } from '#/components/common/hero-badge'
import { HeroChips } from '#/components/common/hero-chips'
import { Reveal } from '#/components/common/reveal'
import { HERO_ID } from '#/constants'
import { divisionHeroCopy } from '#/content/layout'
import { useCapabilitiesQuery } from '#/hooks/queries/capabilities.query'
import { cn } from '#/lib/utils'
import type {
  ButtonLink as ButtonLinkProps,
  Capability,
  DivisionSlug,
  Photo as PhotoProps,
} from '#/types'

interface DivisionHeroProps {
  badge: string
  title: string
  titleEnd?: string
  body: string
  actions?: Array<ButtonLinkProps>
  image?: PhotoProps
  // Media keeps its full-bleed reel; photo pages use the coming-soon backdrop.
  video?: boolean
  // Lists this division's services (optionally one Academy pathway) as tags under the buttons.
  highlights?: { slug: DivisionSlug; group?: Capability['group'] }
}

export function DivisionHero({
  badge,
  title,
  titleEnd,
  body,
  actions = [],
  image,
  video,
  highlights,
}: DivisionHeroProps) {
  const { data: capabilities = [] } = useCapabilitiesQuery(
    highlights?.slug ?? 'agency',
  )
  const chips = highlights
    ? capabilities
        .filter((item) => !highlights.group || item.group === highlights.group)
        .map((item) => ({ id: item.id, label: item.title }))
    : []

  const content = (
    <Container className="relative flex flex-col items-center pt-36 pb-20 text-center text-white sm:pt-40 sm:pb-24">
      <Reveal>
        <HeroBadge>{badge}</HeroBadge>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] font-normal tracking-tight text-balance sm:text-6xl lg:text-7xl">
          <span className="block">{title}</span>
          {titleEnd && (
            <span className="block font-light text-white/90">{titleEnd}</span>
          )}
        </h1>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          {body}
        </p>
      </Reveal>
      {actions.length > 0 && (
        <Reveal delay={0.3} className="flex w-full justify-center">
          <HeroActions actions={actions} />
        </Reveal>
      )}
      {chips.length > 0 && (
        <Reveal delay={0.4}>
          <HeroChips title={divisionHeroCopy.highlights} items={chips} />
        </Reveal>
      )}
    </Container>
  )

  const shell = '-mt-16 flex min-h-[80svh] items-center'

  if (video) {
    return (
      <BackgroundVideo id={HERO_ID} className={shell}>
        <span className="pointer-events-none absolute inset-0 bg-cinema/60" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-cinema/70 to-transparent" />
        {content}
      </BackgroundVideo>
    )
  }

  return (
    <section
      id={HERO_ID}
      className={cn('relative overflow-hidden bg-cinema', shell)}
    >
      {image && <HeroBackdrop image={image} />}
      {content}
    </section>
  )
}
