/** The range chosen at the top of a brand page, and the words that stand for it. */
import { periodFor, rangeFor } from './sheet'
import type { DateRange } from './sheet'
import type { DateRangePreset } from './types'
import { shortDate } from './feeds'

export type TopRange = { preset: DateRangePreset } | { preset: 'custom'; from: string; to: string }

const WORDS: Record<DateRangePreset, string> = {
  today: 'today', yesterday: 'yesterday', '7d': 'last 7 days', '14d': 'last 14 days', '30d': 'last 30 days',
  this_month: 'this month', prev_month: 'last month', '90d': 'last 90 days',
}

export const datesFor = (r: TopRange, today: string): DateRange => (r.preset === 'custom' ? rangeFor(r, today) : periodFor(r.preset, today))

/** "today", "last 7 days", "this month" or "1 Dec to 7 Dec". */
export function rangeText(r: TopRange) {
  if (r.preset !== 'custom') return WORDS[r.preset]
  const d = rangeFor(r)
  return d.start === d.end ? shortDate(d.start) : `${shortDate(d.start)} to ${shortDate(d.end)}`
}
export const heading = (s: string) => s[0].toUpperCase() + s.slice(1)
