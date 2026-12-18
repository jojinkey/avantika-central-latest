import { useSheet } from '../context/SheetContext'
import { useFounderData } from './useFounderData'
import { useFeeds } from './useFeeds'
import { REVIEW_BUSINESS, ratingViews } from '../data/founder'
import { OUTLET_LIST, amount, businessDate, forOutlet, lastDays, outletKey } from '../data/feeds'
import type { OutletFilter, Row } from '../data/feeds'

export interface HealthRow {
  name: string; count: number; positive: number; neutral: number; negative: number; rating: number | null
  /** Optional columns; null when the export does not carry them. */
  over24h: number | null; over48h: number | null; over7d: number | null; responded: number | null
}

/** Latest snapshot per outlet, summed by name within one group. */
export function groupHealth(rows: Row[], group: string): HealthRow[] {
  const latest = rows.filter((r) => !rows.some((x) => x.outlet_id === r.outlet_id && x.as_of > r.as_of))
  const by = new Map<string, HealthRow & { weighted: number; rated: number }>()
  for (const r of latest.filter((x) => (x.group ?? '').trim().toLowerCase() === group)) {
    const e = by.get(r.name) ?? { name: r.name, count: 0, positive: 0, neutral: 0, negative: 0, rating: null, over24h: null, over48h: null, over7d: null, responded: null, weighted: 0, rated: 0 }
    const n = amount(r.count) ?? 0
    e.count += n
    e.positive += amount(r.positive) ?? 0
    e.neutral += amount(r.neutral) ?? 0
    e.negative += amount(r.negative) ?? 0
    for (const k of ['over24h', 'over48h', 'over7d', 'responded'] as const) {
      const v = amount(r[k])
      if (v !== null) e[k] = (e[k] ?? 0) + v
    }
    const rating = amount(r.rating)
    if (rating !== null) {
      e.weighted += rating * n
      e.rated += n
      e.rating = e.rated ? e.weighted / e.rated : null
    }
    by.set(r.name, e)
  }
  return [...by.values()].sort((a, b) => b.count - a.count)
}

/** Public Google ratings, the in-house guest feedback form, and the review-tool export. */
export function useBrandHealth(scope: OutletFilter) {
  const { sys, loading } = useSheet()
  const { data: founder, loading: founderLoading } = useFounderData()
  const feeds = useFeeds()
  const outlets = OUTLET_LIST.filter((o) => scope === 'all' || o.key === scope)

  const ratings = outlets.flatMap((o) => ratingViews(founder.ratings, o.key))
  const reviewCount = ratings.reduce((t, r) => t + r.count, 0)
  const publicRating = reviewCount ? ratings.reduce((t, r) => t + r.latest * r.count, 0) / reviewCount : null

  const days = lastDays(businessDate(), 30)
  const feedback = (sys.SysFeedbackDaily ?? []).filter((r) => days.includes(r.date_ist) && (scope === 'all' ? !!outletKey(r.outlet) : outletKey(r.outlet) === scope))
  const responses = feedback.reduce((t, r) => t + (amount(r.responses) ?? 0), 0)
  const privateRating = responses ? feedback.reduce((t, r) => t + (amount(r.avg_rating) ?? 0) * (amount(r.responses) ?? 0), 0) / responses : null

  // Google's featured reviews come for Embassy as one business, so they appear only in the all-brands view.
  const businesses = [...outlets.map((o) => REVIEW_BUSINESS[o.key]), ...(scope === 'all' ? ['Embassy'] : [])].filter(Boolean)
  const google = founder.reviews.filter((r) => businesses.includes(r.business)).sort((a, b) => (b.review_date ?? '').localeCompare(a.review_date ?? ''))
  const featured = google.slice(0, 4)
  // Every review we hold text for: the review-tool export first, then Google's featured ones.
  const texts: Row[] = [
    ...forOutlet(feeds.reviews.rows, scope),
    ...google.map((r) => ({ date: r.review_date ?? '', source: 'Google', rating: r.star_rating ?? '', text: r.review_text ?? '' })),
  ]
  const rows = forOutlet(feeds.health.rows, scope)

  return { ratings, reviewCount, publicRating, responses, privateRating, featured, texts, rows, feed: feeds.health, loading: loading || founderLoading }
}
