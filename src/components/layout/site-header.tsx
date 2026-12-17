import { useCallback, useEffect, useRef, useState } from 'react'
import { BrandMark } from '#/components/common/brand-mark'
import { ButtonLink } from '#/components/common/button-link'
import { DivisionSwitch } from '#/components/layout/division-switch'
import { Container } from '#/components/common/container'
import { Icon } from '#/components/common/icon'
import { MobileNav } from '#/components/layout/mobile-nav'
import { headerCopy } from '#/content/layout'
import type { HeaderNav } from '#/content/layout'
import { usePassedElement } from '#/hooks/use-passed-element'
import { useScrolled } from '#/hooks/use-scrolled'
import { cn } from '#/lib/utils'

// Header height plus a little runway, so it turns solid just before the hero leaves the screen.
const OVERLAY_EXIT_OFFSET = 64 + 120

// One header for the hub and every division. With overlayUntil it floats clear over that element.
export function SiteHeader({
  nav,
  overlayUntil,
}: {
  nav: HeaderNav
  overlayUntil?: string
}) {
  const scrolled = useScrolled(40)
  const passedOverlay = usePassedElement(overlayUntil, OVERLAY_EXIT_OFFSET)
  const [open, setOpen] = useState(false)
  const [menuTop, setMenuTop] = useState(0)
  const headerRef = useRef<HTMLElement>(null)
  const closeMenu = useCallback(() => setOpen(false), [])

  // The menu is lg:hidden, so close it (and release the scroll lock) on wider screens.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = () => desktop.matches && setOpen(false)
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  const toggleMenu = () => {
    setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 0)
    setOpen((value) => !value)
  }
  const clear = Boolean(overlayUntil) && !passedOverlay && !open

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-300',
        clear
          ? 'border-transparent bg-transparent text-white'
          : scrolled || open
            ? 'border-border bg-background/90 backdrop-blur'
            : 'border-transparent bg-background',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <a href="/" aria-label={headerCopy.home}>
            <BrandMark pill={nav.pill} tone={clear ? 'light' : 'dark'} />
          </a>
          {nav.divisionSwitch && (
            <DivisionSwitch
              divisions={nav.divisionSwitch}
              clear={clear}
              className="hidden md:grid"
            />
          )}
        </div>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={cn(
                'text-sm transition-colors',
                clear
                  ? 'text-white/80 hover:text-white'
                  : 'text-foreground/75 hover:text-foreground',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ButtonLink
          {...nav.cta}
          variant={clear ? 'light' : nav.cta.variant}
          className="hidden h-10 px-5 lg:inline-flex"
        />
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? headerCopy.closeMenu : headerCopy.openMenu}
          className={cn(
            'grid size-10 place-items-center rounded-full transition-colors lg:hidden',
            clear ? 'bg-white/15 text-white backdrop-blur' : 'bg-secondary',
          )}
        >
          <Icon name={open ? 'close' : 'menu'} className="size-5" />
        </button>
      </Container>
      <MobileNav nav={nav} open={open} top={menuTop} onNavigate={closeMenu} />
    </header>
  )
}
