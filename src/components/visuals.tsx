import { useState } from 'react'
import type { PointerEvent } from 'react'
/** Small chart pieces. Every mark carries its value as text, so colour is never the only cue. */
const num = (v: number) => v.toLocaleString('en-IN')

export interface BarRow { label: string; value: number | null; before?: number | null; note?: string; color?: string }

export function Bars({ rows, format = num }: { rows: BarRow[]; format?: (v: number) => string }) {
  const top = Math.max(1, ...rows.flatMap((r) => [r.value ?? 0, r.before ?? 0]))
  const width = (v: number) => `${v > 0 ? Math.max(2, (100 * v) / top) : 0}%`
  return (
    <ul className="space-y-2.5">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="flex items-baseline justify-between gap-3 text-xs">
            <span className="text-[var(--ink-soft)]">{r.label}{r.note && <span className="text-[var(--ink-faint)]"> · {r.note}</span>}</span>
            <span className="font-semibold tabular-nums text-[var(--ink)]">{r.value === null ? '—' : format(r.value)}</span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-[var(--bg-soft)]"><div className="h-2 rounded-full" style={{ width: width(r.value ?? 0), background: r.color ?? 'var(--gold)' }} /></div>
          {r.before != null && <div className="mt-0.5 h-1" title={`Before: ${format(r.before)}`}><div className="h-1 rounded-full bg-[var(--ink-faint)] opacity-40" style={{ width: width(r.before) }} /></div>}
        </li>
      ))}
    </ul>
  )
}

const TONES = ['var(--gold)', 'var(--teak)', 'var(--sage)', 'var(--crimson)', 'var(--ink-faint)', 'var(--gold-soft)']

/** Share of a whole. Beyond six slices the rest fold into "Other". */
export function Donut({ slices, label }: { slices: { label: string; value: number; color?: string }[]; label: string }) {
  const shown = slices.length > 6 ? [...slices.slice(0, 5), { label: 'Other', value: slices.slice(5).reduce((t, s) => t + s.value, 0), color: undefined }] : slices
  const total = shown.reduce((t, s) => t + s.value, 0)
  let before = 0
  return (
    <div className="flex flex-wrap items-center gap-5">
      <svg viewBox="0 0 42 42" className="h-32 w-32 shrink-0" role="img" aria-label={shown.map((s) => `${s.label} ${s.value}`).join(', ')}>
        <circle cx="21" cy="21" r="15.915" fill="none" stroke="var(--bg-soft)" strokeWidth="6" />
        {total > 0 && shown.map((s, i) => {
          const share = (100 * s.value) / total
          const offset = 25 - before
          const dash = Math.max(0, share - 0.8)
          before += share
          return <circle key={s.label} cx="21" cy="21" r="15.915" fill="none" stroke={s.color ?? TONES[i % TONES.length]} strokeWidth="6" strokeDasharray={`${dash} ${100 - dash}`} strokeDashoffset={offset} />
        })}
        <text x="21" y="22" textAnchor="middle" className="fill-[var(--ink)] text-[7px] font-semibold">{num(total)}</text>
        <text x="21" y="26.5" textAnchor="middle" className="fill-[var(--ink-faint)] text-[3.2px] uppercase">{label}</text>
      </svg>
      <ul className="min-w-[9rem] flex-1 space-y-1 text-xs">
        {shown.map((s, i) => (
          <li key={s.label} className="flex items-center gap-2">
            <i className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.color ?? TONES[i % TONES.length] }} />
            <span className="flex-1 text-[var(--ink-soft)]">{s.label}</span>
            <span className="tabular-nums text-[var(--ink)]">{num(s.value)} · {total ? Math.round((100 * s.value) / total) : 0}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Ring({ value, label, size = 64 }: { value: number | null; label: string; size?: number }) {
  const v = value === null ? 0 : Math.max(0, Math.min(100, value))
  return (
    <svg viewBox="0 0 36 36" width={size} height={size} className="shrink-0" role="img" aria-label={`${label}: ${value === null ? 'no data' : `${Math.round(v)}%`}`}>
      <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--ring-track)" strokeWidth="3.5" />
      {value !== null && <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${v} ${100 - v}`} strokeDashoffset="25" />}
      <text x="18" y="21" textAnchor="middle" className="fill-[var(--ink)] text-[9px] font-semibold">{value === null ? '—' : `${Math.round(v)}%`}</text>
    </svg>
  )
}

/** One series as a filled line. Hover or touch a day to read it; gaps stay gaps. */
export function AreaChart({ points, format, label }: { points: { x: string; y: number | null }[]; format: (v: number) => string; label: string }) {
  const [at, setAt] = useState<number | null>(null)
  const top = Math.max(1, ...points.map((p) => p.y ?? 0)) * 1.05
  const x = (i: number) => (points.length < 2 ? 50 : (100 * i) / (points.length - 1))
  const y = (v: number) => 40 - (38 * v) / top
  const seen = points.map((p, i) => ({ i, v: p.y })).filter((p): p is { i: number; v: number } => p.v !== null)
  const line = seen.map((p, k) => `${k && seen[k - 1].i === p.i - 1 ? 'L' : 'M'}${x(p.i)} ${y(p.v)}`).join(' ')
  const shown = at ?? seen[seen.length - 1]?.i ?? 0
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setAt(Math.max(0, Math.min(points.length - 1, Math.round(((e.clientX - r.left) / r.width) * (points.length - 1)))))
  }
  if (!seen.length) return <p className="text-xs text-[var(--ink-soft)]">No sales rows for these days.</p>
  const picked = points[shown]
  return (
    <div>
      <p className="h-4 text-right text-[11px] tabular-nums text-[var(--ink-soft)]">{picked.x} · <b className="text-[var(--ink)]">{picked.y === null ? 'no record' : format(picked.y)}</b></p>
      <div className="relative h-28 touch-pan-y" onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)}>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full" role="img" aria-label={`${label}, ${points[0].x} to ${points[points.length - 1].x}`}>
          <defs>
            <linearGradient id="ac-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--gold)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {seen.length > 1 && <path d={`${line} L${x(seen[seen.length - 1].i)} 40 L${x(seen[0].i)} 40 Z`} fill="url(#ac-area)" />}
          <path d={line} fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <line x1={x(shown)} x2={x(shown)} y1="0" y2="40" stroke="var(--line)" vectorEffect="non-scaling-stroke" />
        </svg>
        {picked.y !== null && <span className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--surface)] bg-[var(--gold)]" style={{ left: `${x(shown)}%`, top: `${(y(picked.y) / 40) * 100}%` }} />}
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-[var(--ink-faint)]"><span>{points[0].x}</span><span>{points[points.length - 1].x}</span></div>
    </div>
  )
}
