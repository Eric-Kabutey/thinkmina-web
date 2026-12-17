/**
 * Tracks whether an element is in the viewport; re-fires on every entry and exit, like brand-lab's ScrollReveal.
 * @author Joseph Nartey
 */
import { useEffect, useRef, useState } from 'react'

export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}
