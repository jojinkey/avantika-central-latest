/** Targets the founder has set for the scorecard. Anything not set falls back to the standing defaults. */
import { BILL_SHARE, RATING_BAR } from './kpis.ts'

export type KpiKey = 'customer_info_pct' | 'feedbacks_pct' | 'google_rating_bar' | 'zomato_rating_bar'
export type KpiTargets = Record<KpiKey, number>

export const KPI_DEFAULTS: KpiTargets = {
  customer_info_pct: Math.round(BILL_SHARE * 100),
  feedbacks_pct: Math.round(BILL_SHARE * 100),
  google_rating_bar: RATING_BAR,
  zomato_rating_bar: RATING_BAR,
}

const BOUNDS: Record<KpiKey, [number, number]> = {
  customer_info_pct: [1, 100], feedbacks_pct: [1, 100], google_rating_bar: [1, 5], zomato_rating_bar: [1, 5],
}
export const kpiBounds = (k: KpiKey) => BOUNDS[k]
export const isKpiKey = (k: string): k is KpiKey => Object.prototype.hasOwnProperty.call(BOUNDS, k)

/** The latest saved row for each KPI of one outlet wins; rows that do not parse or are out of range are ignored. */
export function resolveTargets(rows: Record<string, string>[], outletId: string): { targets: KpiTargets; setAt: Partial<Record<KpiKey, string>> } {
  const targets = { ...KPI_DEFAULTS }
  const setAt: Partial<Record<KpiKey, string>> = {}
  for (const r of rows) {
    if ((r.outlet_id ?? '').trim() !== outletId) continue
    const kpi = (r.kpi ?? '').trim()
    if (!isKpiKey(kpi)) continue
    const v = Number((r.value ?? '').trim())
    const [lo, hi] = BOUNDS[kpi]
    const at = (r.set_at ?? '').trim()
    if (!Number.isFinite(v) || (r.value ?? '').trim() === '' || v < lo || v > hi) continue
    if (setAt[kpi] !== undefined && at < setAt[kpi]!) continue
    targets[kpi] = v
    setAt[kpi] = at
  }
  return { targets, setAt }
}
