import { storyCopy } from '#/content/hub'
import type { Leader } from '#/types'

export function CeoQuote({ leader }: { leader: Leader }) {
  return (
    <figure className="rounded-3xl bg-muted p-6 sm:p-8">
      <p className="text-sm font-medium text-brand-ink">
        {storyCopy.ceoEyebrow}
      </p>
      <blockquote className="mt-3 font-display text-xl leading-snug sm:text-2xl">
        “{leader.quote}”
      </blockquote>
      <figcaption className="mt-5 text-sm">
        <span className="font-semibold">{leader.name}</span>
        <span className="text-muted-foreground"> · {leader.role}</span>
      </figcaption>
    </figure>
  )
}
