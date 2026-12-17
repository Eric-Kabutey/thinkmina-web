/**
 * Reports whether an element's bottom edge has scrolled up to within `offset` px of the viewport top.
 * @author Joseph Nartey
 */
import { useEffect, useState } from 'react'

export function usePassedElement(id: string | undefined, offset = 0) {
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    if (!id) return
    const element = document.getElementById(id)
    if (!element) return
    const update = () =>
      setPassed(element.getBoundingClientRect().bottom <= offset)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [id, offset])

  return passed
}
