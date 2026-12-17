import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { ctaCopy } from '#/content/hub'
import { useOfficeQuery } from '#/hooks/queries/office.query'
import { telHref } from '#/lib/utils'

export function FinalCta() {
  const { data: office } = useOfficeQuery()
  const mainLine = office?.phones.at(0)?.numbers.at(0)

  return (
    <section id="contact" className="scroll-mt-20 pb-20 sm:pb-28">
      <Container>
        <Reveal>
          <div className="hero-wash flex flex-col items-center rounded-[2rem] bg-surface px-6 py-16 text-center sm:py-20">
            <h2 className="max-w-2xl font-display text-4xl leading-[1.05] font-normal tracking-tight text-balance sm:text-5xl">
              {ctaCopy.title}
            </h2>
            <p className="mt-4 max-w-md text-base text-muted-foreground">
              {ctaCopy.body}
            </p>
            {office && (
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {mainLine && (
                  <ButtonLink
                    label={`${ctaCopy.call} ${mainLine}`}
                    href={telHref(mainLine)}
                    variant="primary"
                  />
                )}
                <ButtonLink
                  label={ctaCopy.email}
                  href={`mailto:${office.email}`}
                  variant="light"
                />
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
