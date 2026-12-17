import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { DivisionSwitch } from '#/components/layout/division-switch'
import type { HeaderNav } from '#/content/layout'
import { useScrollLock } from '#/hooks/use-scroll-lock'
import { cn } from '#/lib/utils'
import type { CSSProperties } from 'react'

// Portalled to <body>: the header's backdrop blur would otherwise trap a fixed panel inside it.
// It fills the screen from the header's bottom edge (top) down, and stays mounted so it can animate out.
export function MobileNav({
  nav,
  open,
  top,
  onNavigate,
}: {
  nav: HeaderNav
  open: boolean
  top: number
  onNavigate: () => void
}) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onNavigate()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onNavigate])

  if (!mounted) return null

  // Each item eases in a beat after the last; closing drops the delays so it leaves at once.
  const item = (index: number) =>
    ({
      transitionDelay: open ? `${120 + index * 45}ms` : '0ms',
    }) as CSSProperties
  const itemClass = cn(
    'transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
    open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
  )

  return createPortal(
    <nav
      id="mobile-nav"
      inert={!open}
      style={{ top }}
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 overflow-y-auto overscroll-contain bg-background transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none lg:hidden',
        open
          ? 'visible translate-y-0 opacity-100'
          : 'invisible -translate-y-2 opacity-0',
      )}
    >
      <Container className="flex min-h-full flex-col py-6">
        {nav.divisionSwitch && (
          <div className={cn('mb-6 md:hidden', itemClass)} style={item(0)}>
            <DivisionSwitch
              divisions={nav.divisionSwitch}
              onNavigate={onNavigate}
            />
          </div>
        )}
        <ul className="flex flex-col">
          {nav.links.map((link, index) => (
            <li
              key={link.id}
              className={cn('border-b border-border', itemClass)}
              style={item(index + 1)}
            >
              <a
                href={link.href}
                onClick={onNavigate}
                className="flex items-center py-4 font-display text-2xl font-normal tracking-tight"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div
          onClick={onNavigate}
          className={cn('mt-auto pt-8', itemClass)}
          style={item(nav.links.length + 1)}
        >
          <ButtonLink {...nav.cta} className="h-12 w-full" />
        </div>
      </Container>
    </nav>,
    document.body,
  )
}
