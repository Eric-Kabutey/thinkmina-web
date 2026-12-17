import { Link } from '@tanstack/react-router'
import { Container } from '#/components/common/container'
import { ecosystemCopy } from '#/content/layout'
import { useDivisionsQuery } from '#/hooks/queries/divisions.query'

const linkClass =
  'group relative flex h-full shrink-0 items-center text-background/65 transition-colors hover:text-background data-[status=active]:text-background'
const underline =
  'absolute inset-x-0 bottom-0 h-0.5 bg-accent opacity-0 group-data-[status=active]:opacity-100'

// Slim strip on every page so visitors can jump between divisions without getting lost.
export function EcosystemBar() {
  const { data: divisions = [] } = useDivisionsQuery()

  return (
    <div className="bg-foreground text-xs">
      <Container className="flex h-9 items-center justify-between gap-6">
        <span className="hidden font-semibold tracking-wide text-background uppercase sm:inline">
          {ecosystemCopy.label}
        </span>
        <nav
          aria-label={ecosystemCopy.navLabel}
          className="-mx-4 flex h-full w-full items-center gap-5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:px-0"
        >
          <Link
            to="/"
            activeOptions={{ exact: true, includeHash: false }}
            className={linkClass}
          >
            {ecosystemCopy.overview}
            <span className={underline} />
          </Link>
          {divisions.map((division) => (
            <Link
              key={division.id}
              to={`/${division.slug}`}
              data-division={division.slug}
              className={linkClass}
            >
              {division.shortName}
              <span className={underline} />
            </Link>
          ))}
        </nav>
      </Container>
    </div>
  )
}
