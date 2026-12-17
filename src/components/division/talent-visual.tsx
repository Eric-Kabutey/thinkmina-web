import { Icon } from '#/components/common/icon'
import { PhoneFrame } from '#/components/common/phone-frame'
import { visualCopy } from '#/content/visuals'
import { cn } from '#/lib/utils'

export function TalentVisual() {
  const copy = visualCopy.talent

  return (
    <div className="relative">
      <PhoneFrame time={visualCopy.time} className="h-56 w-48">
        <p className="text-[9px] text-muted-foreground">{copy.greeting}</p>
        <p className="text-xs font-semibold">{copy.title}</p>
        <div className="mt-2 grid grid-cols-3 gap-1">
          {copy.stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-md bg-muted px-1 py-1.5 text-center"
            >
              <p className="text-[8px] text-muted-foreground">{stat.label}</p>
              <p className="text-xs font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[8px] font-medium tracking-wide text-muted-foreground uppercase">
          {copy.listTitle}
        </p>
        <ul className="mt-1 flex flex-col">
          {copy.candidates.map((candidate) => (
            <li
              key={candidate.id}
              className="flex items-center gap-1.5 border-b border-border py-1.5 text-[9px]"
            >
              <span
                className={cn(
                  'grid size-3 place-items-center rounded-full',
                  candidate.done
                    ? 'bg-accent text-accent-foreground'
                    : 'border border-border',
                )}
              >
                {candidate.done && (
                  <Icon name="check" className="size-2" strokeWidth={3} />
                )}
              </span>
              {candidate.role}
            </li>
          ))}
        </ul>
      </PhoneFrame>
      <div className="absolute top-6 -right-14 sm:-right-24 flex items-center gap-2 rounded-xl bg-card p-2.5 pr-4 shadow-soft">
        <span className="grid size-7 place-items-center rounded-lg bg-accent-soft text-accent-ink">
          <Icon name="briefcase" className="size-3.5" />
        </span>
        <span>
          <span className="block text-[9px] text-muted-foreground">
            {copy.chip.label}
          </span>
          <span className="block text-xs font-semibold">{copy.chip.value}</span>
        </span>
      </div>
    </div>
  )
}
