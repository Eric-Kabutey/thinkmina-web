import { ButtonLink } from '#/components/common/button-link'
import { cn } from '#/lib/utils'
import type { ButtonLink as ButtonLinkProps } from '#/types'

// Two buttons share one row on phones. Compact heroes keep only the first there,
// left-aligned with an arrow; larger screens always show every button.
export function HeroActions({
  actions,
  compact,
}: {
  actions: Array<ButtonLinkProps>
  compact?: boolean
}) {
  return (
    <div
      className={cn(
        'mt-8 flex gap-2 sm:w-auto sm:max-w-none sm:justify-center sm:gap-3',
        compact ? 'gap-3' : 'w-full max-w-md justify-center',
      )}
    >
      {actions.map(({ id, ...action }, index) => (
        <ButtonLink
          key={id}
          {...action}
          icon={compact && index === 0 ? 'arrow-up-right' : undefined}
          iconClassName="sm:hidden"
          className={cn(
            'whitespace-nowrap sm:flex-none sm:px-6 sm:text-sm',
            !compact && 'min-w-0 flex-1 px-3 text-[13px]',
            compact && index === 0 && 'h-12 px-6 sm:h-11',
            compact && index > 0 && 'max-sm:hidden',
          )}
        />
      ))}
    </div>
  )
}
