import { cn } from '#/lib/utils'

// Brand-lab's pagination: the active slide is a long bar, the rest short ones.
export function CarouselBars({
  count,
  index,
  label,
  tone = 'dark',
  onSelect,
}: {
  count: number
  index: number
  label: string
  tone?: 'dark' | 'light'
  onSelect: (index: number) => void
}) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`${label} ${i + 1}`}
          aria-current={i === index || undefined}
          onClick={() => onSelect(i)}
          className={cn(
            'h-1 rounded-full transition-all duration-300',
            i === index
              ? cn('w-10', tone === 'dark' ? 'bg-primary' : 'bg-white')
              : cn('w-3', tone === 'dark' ? 'bg-border' : 'bg-white/30'),
          )}
        />
      ))}
    </div>
  )
}
