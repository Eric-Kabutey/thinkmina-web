import { Icon } from '#/components/common/icon'
import { visualCopy } from '#/content/visuals'

export function AgencyVisual() {
  const { back, front, next } = visualCopy.agency

  return (
    <div className="relative mb-auto w-full max-w-xs pt-2">
      <div className="mx-4 flex items-center justify-between rounded-xl bg-card/70 px-4 py-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="grid size-4 place-items-center rounded-full bg-accent/50 text-accent-foreground">
            <Icon name="check" className="size-2.5" strokeWidth={3} />
          </span>
          {back.title}
        </span>
        <span className="rounded bg-muted px-1.5 py-0.5 text-[10px]">
          {back.tag}
        </span>
      </div>
      <div className="relative -mt-1 rounded-xl bg-card p-4 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-medium">
            <span className="grid size-4 place-items-center rounded-full bg-accent text-accent-foreground">
              <Icon name="check" className="size-2.5" strokeWidth={3} />
            </span>
            {front.title}
          </span>
          <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
            {front.tag}
          </span>
        </div>
        <p className="mt-2 pl-6 text-xs text-muted-foreground">
          {front.subtitle}
        </p>
        <span className="mt-3 ml-6 inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-[10px] font-medium">
          <span className="size-1.5 rounded-full bg-danger" />
          {front.priority}
        </span>
      </div>
      <div className="mx-8 rounded-b-xl bg-card/60 px-4 pt-3 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-[10px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-muted-foreground/50" />
          {next}
        </span>
      </div>
    </div>
  )
}
