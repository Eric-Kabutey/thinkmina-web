import { ButtonLink } from '#/components/common/button-link'
import type { ButtonLink as ButtonLinkProps } from '#/types'

// Two hero buttons share one row on phones (equal halves, smaller text) and size to content above.
export function HeroActions({ actions }: { actions: Array<ButtonLinkProps> }) {
  return (
    <div className="mt-8 flex w-full max-w-md justify-center gap-2 sm:w-auto sm:max-w-none sm:gap-3">
      {actions.map(({ id, ...action }) => (
        <ButtonLink
          key={id}
          {...action}
          className="min-w-0 flex-1 px-3 text-[13px] whitespace-nowrap sm:flex-none sm:px-6 sm:text-sm"
        />
      ))}
    </div>
  )
}
