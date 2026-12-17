/**
 * Drives a CSS scroll-snap row: tracks the active slide and scrolls to a slide or by one.
 * @author Joseph Nartey
 */
import { useCallback, useEffect, useRef, useState } from 'react'

export function useSnapCarousel<T extends HTMLElement>(
  align: 'start' | 'center' = 'start',
) {
  const ref = useRef<T>(null)
  const [index, setIndex] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  // Where the track must scroll to so a slide sits at its snap point.
  const targetFor = useCallback(
    (track: T, slide: HTMLElement) =>
      align === 'center'
        ? slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2
        : slide.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft),
    [align],
  )

  useEffect(() => {
    const track = ref.current
    if (!track) return
    const update = () => {
      const slides = Array.from(track.children) as Array<HTMLElement>
      let nearest = 0
      slides.forEach((slide, i) => {
        const distance = Math.abs(targetFor(track, slide) - track.scrollLeft)
        const best = Math.abs(
          targetFor(track, slides[nearest]) - track.scrollLeft,
        )
        if (distance < best) nearest = i
      })
      setIndex(nearest)
      setCanPrev(track.scrollLeft > 4)
      setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
    }
    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [targetFor])

  const scrollTo = useCallback(
    (next: number) => {
      const track = ref.current
      const slide = track?.children[next] as HTMLElement | undefined
      if (!track || !slide) return
      track.scrollTo({ left: targetFor(track, slide), behavior: 'smooth' })
    },
    [targetFor],
  )

  return {
    ref,
    index,
    canPrev,
    canNext,
    scrollTo,
    prev: () => scrollTo(Math.max(0, index - 1)),
    next: () => scrollTo(index + 1),
  }
}
