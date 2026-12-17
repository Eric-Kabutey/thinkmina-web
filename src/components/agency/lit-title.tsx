import { useScrollProgress } from '#/hooks/use-scroll-progress'
import type { CSSProperties } from 'react'

// Brand-lab's heading: letters darken one after another as the reader scrolls past.
// Screen readers get the plain title; the per-letter spans are decoration.
export function LitTitle({ title }: { title: string }) {
  const ref = useScrollProgress<HTMLHeadingElement>()
  const words = title.split(' ')
  let offset = 0

  return (
    <h2
      ref={ref}
      style={{ '--span': 5 / title.length } as CSSProperties}
      className="max-w-xl text-center font-display text-3xl leading-tight font-normal tracking-tight text-balance sm:text-4xl"
    >
      <span className="sr-only">{title}</span>
      <span aria-hidden>
        {words.map((word, wordIndex) => {
          const start = offset
          offset += word.length + 1
          return (
            <span
              key={`${word}-${start}`}
              className="inline-block whitespace-nowrap"
            >
              {word.split('').map((char, charIndex) => (
                <span
                  key={charIndex}
                  className="lit-char inline-block"
                  style={
                    {
                      '--start': (start + charIndex) / title.length,
                    } as CSSProperties
                  }
                >
                  {char}
                </span>
              ))}
              {wordIndex < words.length - 1 && ' '}
            </span>
          )
        })}
      </span>
    </h2>
  )
}
