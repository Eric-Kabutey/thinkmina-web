import { cn } from '#/lib/utils'
import { Reveal } from '#/components/common/reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  titleEnd?: string
  body?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  titleEnd,
  body,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div
        className={cn(
          'flex max-w-xl flex-col gap-4',
          align === 'center' && 'mx-auto items-center text-center',
          className,
        )}
      >
        {eyebrow && (
          <p className="text-sm font-medium text-accent-ink">{eyebrow}</p>
        )}
        <h2 className="font-display text-4xl leading-[1.05] font-normal tracking-tight text-balance sm:text-5xl">
          {title}
          {titleEnd && (
            <>
              {' '}
              <span className="sm:block">{titleEnd}</span>
            </>
          )}
        </h2>
        {body && (
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            {body}
          </p>
        )}
      </div>
    </Reveal>
  )
}
