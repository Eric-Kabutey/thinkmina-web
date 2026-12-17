import { Photo } from '#/components/common/photo'
import { cn } from '#/lib/utils'
import type { Client, Partner } from '#/types'

interface WorkPanelProps {
  client: Client
  logo?: Partner['logo']
  index: number
  active: boolean
  onActivate: () => void
}

// On desktop the active panel widens and reveals its story; phones always show everything.
export function WorkPanel({
  client,
  logo,
  index,
  active,
  onActivate,
}: WorkPanelProps) {
  return (
    <article
      tabIndex={0}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      data-active={active || undefined}
      className={cn(
        'group relative w-[82%] shrink-0 snap-start overflow-hidden rounded-3xl bg-surface text-white outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground sm:w-[60%]',
        'lg:w-auto lg:min-w-0 lg:shrink lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)]',
        active ? 'lg:grow-[2.6]' : 'lg:grow',
      )}
    >
      <div className="aspect-4/5 lg:absolute lg:inset-0 lg:aspect-auto">
        {client.image && (
          <Photo
            image={client.image}
            className="transition-transform duration-700 group-data-active:scale-[1.03]"
          />
        )}
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/10" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
        {logo && (
          <span className="flex h-9 items-center rounded-full bg-white px-3">
            <img
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              className="h-5 w-auto max-w-24 object-contain"
            />
          </span>
        )}
        <span className="text-sm text-white/70 tabular-nums">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:p-6">
        <span className="text-sm font-medium text-brand">{client.sector}</span>
        <h3 className="font-display text-2xl leading-tight font-normal tracking-tight sm:text-3xl lg:whitespace-nowrap">
          {client.name}
        </h3>
        <div
          className={cn(
            'flex flex-col gap-4 lg:max-w-md lg:transition-opacity lg:duration-500',
            active ? 'lg:opacity-100 lg:delay-200' : 'lg:opacity-0',
          )}
        >
          {client.caseStudy && (
            <p className="text-[15px] leading-relaxed text-white/80">
              {client.caseStudy}
            </p>
          )}
          {client.services && (
            <ul className="flex flex-wrap gap-2">
              {client.services.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-white/25 px-3 py-1 text-xs text-white/90"
                >
                  {service}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  )
}
