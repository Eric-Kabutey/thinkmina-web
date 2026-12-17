import { Icon } from '#/components/common/icon'
import { visualCopy } from '#/content/visuals'

export function MediaVisual() {
  const { film, rows } = visualCopy.media

  return (
    <div className="mb-auto w-full max-w-[17rem] rounded-2xl bg-card p-3 shadow-soft">
      <div className="relative grid aspect-video place-items-center overflow-hidden rounded-xl bg-foreground">
        <span className="grid size-10 place-items-center rounded-full bg-card/95 text-foreground">
          <Icon name="play" className="ml-0.5 size-4 fill-current" />
        </span>
        <span className="absolute bottom-2 left-3 text-left">
          <span className="block text-[9px] text-background/60">
            {film.label}
          </span>
          <span className="block text-xs font-medium text-background">
            {film.title}
          </span>
        </span>
        <span className="absolute right-3 bottom-3 h-1 w-16 overflow-hidden rounded-full bg-background/25">
          <span className="block h-full w-2/3 bg-background" />
        </span>
      </div>
      <ul className="mt-2 flex flex-col">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center gap-2.5 px-1 py-2">
            <span className="grid size-7 place-items-center rounded-lg bg-muted">
              <Icon name={row.icon} className="size-3.5" />
            </span>
            <span className="flex-1 text-xs font-medium">{row.label}</span>
            <span className="text-[10px] text-muted-foreground">
              {row.meta}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
