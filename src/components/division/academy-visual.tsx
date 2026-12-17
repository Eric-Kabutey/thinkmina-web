import { Icon } from '#/components/common/icon'
import { visualCopy } from '#/content/visuals'
import { cn } from '#/lib/utils'

export function AcademyVisual() {
  const copy = visualCopy.academy
  const done = copy.sessions.filter((session) => session.done).length

  return (
    <div className="my-auto w-full max-w-[17rem] rounded-2xl bg-card p-4 shadow-soft">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent-ink">
          <Icon name="graduation-cap" className="size-4" />
        </span>
        <span>
          <span className="block text-[10px] text-muted-foreground">
            {copy.label}
          </span>
          <span className="block text-sm font-medium">{copy.title}</span>
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <span
            className="block h-full rounded-full bg-accent"
            style={{ width: `${(done / copy.sessions.length) * 100}%` }}
          />
        </span>
        <span className="text-[10px] text-muted-foreground">
          {copy.progress}
        </span>
      </div>
      <ul className="mt-2 flex flex-col">
        {copy.sessions.map((session) => (
          <li
            key={session.id}
            className="flex items-center gap-2 border-b border-border py-2 text-xs last:border-0"
          >
            <span
              className={cn(
                'grid size-4 place-items-center rounded-full',
                session.done
                  ? 'bg-accent text-accent-foreground'
                  : 'border border-border',
              )}
            >
              {session.done && (
                <Icon name="check" className="size-2.5" strokeWidth={3} />
              )}
            </span>
            <span className={cn(!session.done && 'text-muted-foreground')}>
              {session.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
