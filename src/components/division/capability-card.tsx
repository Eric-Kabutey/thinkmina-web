import { Icon } from '#/components/common/icon'
import type { Capability } from '#/types'

export function CapabilityCard({ capability }: { capability: Capability }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl bg-surface p-7 sm:p-8">
      <span className="grid size-11 place-items-center rounded-full bg-accent-soft text-accent-ink">
        <Icon name={capability.icon} className="size-5" />
      </span>
      <h3 className="font-display text-2xl leading-tight font-medium tracking-tight">
        {capability.title}
      </h3>
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        {capability.body}
      </p>
    </article>
  )
}
