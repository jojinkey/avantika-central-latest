import { useState } from 'react'
import type { ReactNode } from 'react'
import { SERIF } from './ui'

/**
 * "Demo Data Abstraction": a feature that is still being built. Its sample figures sit frosted behind a
 * "Phase 2 Feature" tag until asked for, and stay labelled as demo data once shown.
 */
export function DemoAbstraction({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  const [shown, setShown] = useState(false)
  return (
    <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className={`${SERIF} text-2xl font-bold text-[var(--ink)]`}>{title}</h3>
          <p className="text-xs text-[var(--ink-soft)]">{sub}</p>
        </div>
        {shown && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--sky-soft)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--sky-ink)]">Demo data · not your figures</span>
            <button type="button" onClick={() => setShown(false)} className="min-h-[40px] px-2 text-xs text-[var(--ink-soft)] underline">Hide</button>
          </div>
        )}
      </div>
      <div className="relative mt-4 min-h-[190px]">
        <div aria-hidden={!shown} {...(shown ? {} : { inert: '' })} className={shown ? '' : 'select-none opacity-60'}>{children}</div>
        {!shown && (
          <div className="ac-veil absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl p-4 text-center">
            <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--ink)]">Phase 2 Feature</span>
            <button type="button" onClick={() => setShown(true)} className="ac-demo-cta min-h-[44px] rounded-full px-5 text-sm font-semibold">Click to View DEMO DATA</button>
          </div>
        )}
      </div>
    </section>
  )
}
