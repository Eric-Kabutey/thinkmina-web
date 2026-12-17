import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { Photo } from '#/components/common/photo'
import { Reveal } from '#/components/common/reveal'
import { agencyConnectCopy } from '#/content/agency'

// Brand-lab's closing panel: a photo behind a large white invitation.
export function ConnectPanel() {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-cinema">
          <Photo image={agencyConnectCopy.image} className="absolute inset-0" />
          <span className="absolute inset-0 bg-cinema/65" />
          <div className="relative flex flex-col items-center gap-6 px-6 py-14 text-center sm:py-20">
            <Reveal>
              <p className="max-w-md font-display text-3xl leading-tight font-normal tracking-tight text-white sm:text-4xl">
                {agencyConnectCopy.title}
              </p>
            </Reveal>
            <Reveal>
              <ButtonLink {...agencyConnectCopy.cta} icon="arrow-up-right" />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
