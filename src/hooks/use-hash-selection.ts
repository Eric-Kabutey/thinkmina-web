/**
 * Keeps a selection in step with the URL hash, so links like #cv open the matching tab.
 * @author Joseph Nartey
 */
import { useEffect, useState } from 'react'

export function useHashSelection(ids: Array<string>) {
  const [selected, setSelected] = useState(ids[0])
  const key = ids.join(',')

  useEffect(() => {
    const options = key.split(',')
    const sync = () => {
      const hash = window.location.hash.slice(1)
      if (options.includes(hash)) setSelected(hash)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [key])

  return [selected, setSelected] as const
}
