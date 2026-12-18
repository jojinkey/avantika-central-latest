import { useEffect, useState } from 'react'
import { fetchTab } from '../data/sheet'
import type { SheetRow } from '../data/sheet'
import { resolveTargets } from '../data/kpiTargets'
import type { KpiKey } from '../data/kpiTargets'

let cache: { at: number; rows: SheetRow[]; found: boolean } | null = null
const TTL = 60 * 1000
const listeners = new Set<() => void>()

/** The saved KPI targets for one outlet. A missing KpiTargets tab means every target is its default. */
export function useKpiTargets(outletId: string) {
  const [, tick] = useState(0)
  const [loading, setLoading] = useState(!cache)
  useEffect(() => {
    const on = () => tick((n) => n + 1)
    listeners.add(on)
    let alive = true
    if (!cache || Date.now() - cache.at >= TTL) {
      void fetchTab('KpiTargets').then(
        (rows) => { cache = { at: Date.now(), rows, found: true } },
        () => { cache = { at: Date.now(), rows: [], found: false } },
      ).then(() => { if (alive) { setLoading(false); on() } })
    } else setLoading(false)
    return () => { alive = false; listeners.delete(on) }
  }, [])
  const { targets, setAt } = resolveTargets(cache?.rows ?? [], outletId)
  const add = (row: SheetRow) => {
    cache = { at: Date.now(), rows: [...(cache?.rows ?? []), row], found: true }
    listeners.forEach((f) => f())
  }
  /** The targets of any outlet, for screens that add up several. */
  const of = (id: string) => resolveTargets(cache?.rows ?? [], id).targets
  return { targets, setAt, loading, add, of }
}

export type SaveKpiResult = { ok: true; row: SheetRow } | { ok: false; message: string }

/** Posts one KPI target to the server function. The browser never holds a Google credential. */
export async function saveKpiTarget(input: { outlet_id: string; kpi: KpiKey; value: number }): Promise<SaveKpiResult> {
  try {
    const res = await fetch('/api/kpi-target', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(input),
    })
    if (res.status === 401) {
      window.dispatchEvent(new Event('ac-auth-required'))
      return { ok: false, message: 'Your session ended. Sign in again.' }
    }
    const body = (await res.json().catch(() => ({}))) as { ok?: boolean; row?: SheetRow; error?: string }
    if (res.ok && body.ok && body.row) return { ok: true, row: body.row }
    const msg: Record<string, string> = {
      not_configured: 'Saving targets is not switched on yet. Setup is still needed.',
      no_tab: 'The targets workbook has no KpiTargets tab yet. Add one with the headers outlet_id, kpi, value, set_at.',
      unexpected_layout: 'The KpiTargets tab does not have the headers outlet_id, kpi, value, set_at, so nothing was saved.',
      bad_value: 'Enter a number.',
      value_out_of_range: 'That number is outside the allowed range.',
      slow_down: 'Wait a few seconds and try again.',
    }
    return { ok: false, message: msg[body.error ?? ''] ?? 'Could not save. Nothing was changed.' }
  } catch {
    return { ok: false, message: 'Could not reach the server. Nothing was changed.' }
  }
}
