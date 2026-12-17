import { Icon } from '#/components/common/icon'
import { Photo } from '#/components/common/photo'
import type { Client } from '#/types'

export function ClientCard({ client }: { client: Client }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-surface">
      <div className="aspect-4/5 overflow-hidden bg-accent-soft">
        {client.image ? (
          <Photo image={client.image} />
        ) : (
          <div className="grid size-full place-items-center text-accent-ink">
            <Icon name="megaphone" className="size-10" strokeWidth={1.5} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className="text-sm text-accent-ink">{client.sector}</span>
        <h3 className="font-display text-2xl leading-tight font-medium tracking-tight">
          {client.name}
        </h3>
        {client.caseStudy && (
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            {client.caseStudy}
          </p>
        )}
      </div>
    </article>
  )
}
