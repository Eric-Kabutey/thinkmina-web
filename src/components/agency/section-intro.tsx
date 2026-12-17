import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { LitTitle } from '#/components/agency/lit-title'
import { SectionTag } from '#/components/agency/section-tag'
import type { ButtonLink as ButtonLinkProps } from '#/types'

// Tag pill over a scroll-lit statement, opening each brand-lab section.
export function SectionIntro({
  id,
  tag,
  title,
  cta,
}: {
  id?: string
  tag: string
  title: string
  cta?: ButtonLinkProps
}) {
  return (
    <section id={id} className="scroll-mt-20 pt-16 pb-2 sm:pt-24">
      <Container className="flex flex-col items-center gap-5">
        <Reveal>
          <SectionTag className="mx-auto">{tag}</SectionTag>
        </Reveal>
        <Reveal>
          <LitTitle title={title} />
        </Reveal>
        {cta && (
          <Reveal>
            <ButtonLink {...cta} icon="arrow-up-right" />
          </Reveal>
        )}
      </Container>
    </section>
  )
}
