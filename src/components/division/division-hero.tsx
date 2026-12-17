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
  // Shorter line shown on phones in place of the body.
  summary?: string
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
  summary,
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
    <Container className="relative flex flex-col items-start pt-36 pb-12 text-left text-white sm:items-center sm:pt-40 sm:pb-24 sm:text-center">
      <Reveal className="max-sm:hidden">
        <HeroBadge>{badge}</HeroBadge>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className="max-w-4xl font-display text-[2.6rem] leading-[1.08] sm:mt-6 sm:text-6xl sm:leading-[1.02] font-normal tracking-tight text-balance sm:text-6xl lg:text-7xl">
          <span className="block">{title}</span>
          {titleEnd && (
            <span className="block font-light text-white/90">{titleEnd}</span>
          )}
        </h1>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="mt-4 max-w-xl text-lg leading-snug text-white/65 sm:mx-auto sm:mt-6 sm:leading-relaxed sm:text-white/75">
          {summary ? (
            <>
              <span className="sm:hidden">{summary}</span>
              <span className="max-sm:hidden">{body}</span>
            </>
          ) : (
            body
          )}
        </p>
      </Reveal>
      {actions.length > 0 && (
        <Reveal
          delay={0.3}
          className="max-sm:order-last sm:flex sm:w-full sm:justify-center"
        >
          <HeroActions actions={actions} compact />
        </Reveal>
      )}
      {chips.length > 0 && (
        <Reveal delay={0.4} className="w-full sm:w-auto">
          <HeroChips
            title={divisionHeroCopy.highlights}
            items={chips}
            compact
          />
        </Reveal>
      )}
    </Container>
  )

  // Phones sit the copy at the bottom so the photo or reel shows above it.
  const shell = '-mt-16 flex min-h-[80svh] items-end sm:items-center'

  if (video) {
    return (
      <BackgroundVideo id={HERO_ID} className={shell}>
        <span className="pointer-events-none absolute inset-0 bg-cinema/25 sm:bg-cinema/60" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-cinema/70 to-transparent max-sm:hidden" />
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
