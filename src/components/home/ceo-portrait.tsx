import { Icon } from '#/components/common/icon'
import { Photo } from '#/components/common/photo'
import { storyCopy } from '#/content/hub'
import type { Leader } from '#/types'

export function CeoPortrait({ leader }: { leader: Leader }) {
  return (
    <figure className="relative mx-auto w-full max-w-md">
      <div className="aspect-4/5 overflow-hidden rounded-3xl bg-surface">
        {leader.image ? (
          <Photo image={leader.image} className="object-[50%_30%]" />
        ) : (
          <div className="grid size-full place-items-center text-muted-foreground">
            <span className="flex flex-col items-center gap-3">
              <span className="grid size-20 place-items-center rounded-full bg-card">
                <Icon name="user" className="size-9" strokeWidth={1.5} />
              </span>
              <span className="text-sm">{storyCopy.photoPending}</span>
            </span>
          </div>
        )}
      </div>
      <figcaption className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-2xl bg-card/95 px-4 py-3 shadow-soft backdrop-blur">
        <span>
          <span className="block text-sm font-semibold">{leader.name}</span>
          <span className="block text-xs text-muted-foreground">
            {leader.role}
          </span>
        </span>
        <span className="grid size-8 place-items-center rounded-full bg-brand text-brand-foreground">
          <Icon name="quote" className="size-3.5" />
        </span>
      </figcaption>
    </figure>
  )
}
