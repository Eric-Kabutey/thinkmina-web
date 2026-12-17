/**
 * Stops the page behind an overlay (the mobile menu) from scrolling while it is open.
 * @author Joseph Nartey
 */
import { useEffect } from 'react'

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
      document.body.style.overflow = ''
    }
  }, [locked])
}
