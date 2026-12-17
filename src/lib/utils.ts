import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ClassValue } from 'clsx'

// Merges Tailwind classes so later ones win (shadcn relies on this).
export function cn(...inputs: Array<ClassValue>) {
  return twMerge(clsx(inputs))
}

// "+220 212 3917" -> "tel:+2202123917" so phones dial from any device.
export function telHref(number: string) {
  return `tel:${number.replace(/[^\d+]/g, '')}`
}
