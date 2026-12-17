import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { SiteHeader } from '#/components/layout/site-header'
import { hubNav, notFoundCopy } from '#/content/layout'

export function NotFound() {
  const { title, body, cta } = notFoundCopy

  return (
    <>
      <SiteHeader nav={hubNav} />
      <section className="py-28">
        <Container className="flex flex-col items-center gap-4 text-center">
          <h1 className="font-display text-5xl font-normal tracking-tight">
            {title}
          </h1>
          <p className="max-w-md text-muted-foreground">{body}</p>
          <ButtonLink {...cta} className="mt-4" />
        </Container>
      </section>
    </>
  )
}
