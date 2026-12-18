import { useEffect, useRef, useState } from 'react'

/** Frosted pill that opens a frosted list. */
export function GlassSelect<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { key: T; label: string }[]; onChange: (v: T) => void }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', out)
    return () => document.removeEventListener('mousedown', out)
  }, [open])
  return (
    <div className="relative min-w-0 flex-1" ref={box} onKeyDown={(e) => { if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false) } }}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)} className="ac-glass flex min-h-[48px] w-full items-center justify-between gap-2 rounded-2xl px-4 text-left">
        <span className="min-w-0">
          <span className="block text-[9px] uppercase tracking-[0.18em] text-[var(--ink-soft)]">{label}</span>
          <span className="block truncate text-sm font-semibold text-[var(--ink)]">{options.find((o) => o.key === value)?.label}</span>
        </span>
        <span aria-hidden className={`text-[var(--ink-soft)] transition-transform ${open ? 'rotate-180' : ''}`}>⌄</span>
      </button>
      {open && (
        <ul role="listbox" aria-label={label} className="ac-glass absolute left-0 right-0 z-10 mt-2 max-h-72 overflow-y-auto rounded-2xl p-1.5">
          {options.map((o) => (
            <li key={o.key} role="option" aria-selected={o.key === value}>
              <button type="button" onClick={() => { onChange(o.key); setOpen(false) }} className={`flex min-h-[40px] w-full items-center justify-between rounded-xl px-3 text-left text-sm text-[var(--ink)] hover:bg-[var(--bg-soft)] ${o.key === value ? 'font-semibold' : ''}`}>
                {o.label}{o.key === value && <span aria-hidden>✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
