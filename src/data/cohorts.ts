import type { Cohort } from '#/types'

// No confirmed dates yet; the Academy page shows "register interest" until this has rows.
const cohorts: Array<Cohort> = []

export async function getCohorts(): Promise<Array<Cohort>> {
  return [...cohorts].sort((a, b) => a.order - b.order)
}
