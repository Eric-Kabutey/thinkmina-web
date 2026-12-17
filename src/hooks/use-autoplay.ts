/**
 * Calls `onTick` after `delay` ms, restarting whenever `step` changes; idle while `paused`.
 * @author Joseph Nartey
 */
import { useEffect, useRef } from 'react'

export function useAutoplay(
  onTick: () => void,
  delay: number,
  step: number,
  paused: boolean,
) {
  const tick = useRef(onTick)
  tick.current = onTick

  useEffect(() => {
    if (paused) return
    const timer = window.setTimeout(() => tick.current(), delay)
    return () => window.clearTimeout(timer)
  }, [delay, step, paused])
}
