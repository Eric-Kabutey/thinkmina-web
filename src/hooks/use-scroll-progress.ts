/**
 * Writes an element's scroll progress (0 → 1) to its --progress CSS variable, like brand-lab's useScroll.
 * Runs from its top reaching 80% of the viewport to its bottom passing 20%; no React re-renders.
 * @author Joseph Nartey
 */
import { useEffect, useRef } from 'react'

export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.style.setProperty('--progress', '1')
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const rect = element.getBoundingClientRect()
      const height = window.innerHeight
      const travelled = height * 0.8 - rect.top
      const distance = height * 0.6 + rect.height
      const progress = Math.min(1, Math.max(0, travelled / distance))
      element.style.setProperty('--progress', progress.toFixed(3))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return ref
}
