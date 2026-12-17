import type { Sector } from '#/types'

// Only sectors backed by named clients; add telecoms and development once confirmed.
const sectors: Array<Sector> = [
  { id: 'fintech', order: 1, name: 'Mobile money & fintech' },
  { id: 'healthcare', order: 2, name: 'Healthcare' },
  { id: 'agribusiness', order: 3, name: 'Agribusiness' },
]

export async function getSectors(): Promise<Array<Sector>> {
  return [...sectors].sort((a, b) => a.order - b.order)
}
