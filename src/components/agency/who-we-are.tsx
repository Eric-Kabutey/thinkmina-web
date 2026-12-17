import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { SectionTag } from '#/components/agency/section-tag'
import { agencyWhoWeAre } from '#/content/agency'

export function WhoWeAre() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="grid gap-6 border-t border-border pt-10 md:grid-cols-[0.6fr_1.4fr] md:gap-12">
          <Reveal>
            <SectionTag>{agencyWhoWeAre.tag}</SectionTag>
          </Reveal>
          <div className="flex flex-col gap-5">
            {agencyWhoWeAre.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={index * 0.1}>
                <p className="text-xl leading-snug font-light tracking-tight sm:text-2xl">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
