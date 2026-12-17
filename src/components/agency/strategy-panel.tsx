import { Photo } from '#/components/common/photo'
import { agencyStrategyPanel } from '#/content/agency'
import { cn } from '#/lib/utils'

export function StrategyPanel({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex flex-col justify-between gap-6 rounded-3xl bg-cinema p-5 text-white sm:p-8',
        className,
      )}
    >
      <div className="aspect-4/3 overflow-hidden rounded-2xl sm:aspect-video lg:aspect-4/3">
        <Photo image={agencyStrategyPanel.image} />
      </div>
      <div className="px-1">
        <h3 className="text-2xl font-normal tracking-tight">
          {agencyStrategyPanel.title}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
          {agencyStrategyPanel.body}
        </p>
      </div>
    </div>
  )
}
