import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { AudienceSwitch } from '#/components/layout/audience-switch'
import type { HeaderNav } from '#/content/layout'

export function MobileNav({
  nav,
  onNavigate,
}: {
  nav: HeaderNav
  onNavigate: () => void
}) {
  return (
    <nav id="mobile-nav" className="border-t border-border lg:hidden">
      <Container className="flex flex-col gap-1 py-4">
        {nav.audiences && (
          <AudienceSwitch
            audiences={nav.audiences}
            onNavigate={onNavigate}
            className="mb-3 md:hidden"
          />
        )}
        {nav.links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            onClick={onNavigate}
            className="rounded-lg px-2 py-3 text-base hover:bg-muted"
          >
            {link.label}
          </a>
        ))}
        <div onClick={onNavigate} className="pt-2">
          <ButtonLink {...nav.cta} className="w-full" />
        </div>
      </Container>
    </nav>
  )
}
