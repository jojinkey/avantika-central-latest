/** Fine gold ornaments for the God View: corner flourishes and a diamond rule. Drawn in the current text colour. */
const CORNER = 'M1 22 V8 Q1 1 8 1 H22 M7 7.5 l1.6 -1.6 l1.6 1.6 l-1.6 1.6 z'

export function Corners({ size = 24, only }: { size?: number; only?: ('tl' | 'tr' | 'br' | 'bl')[] }) {
  const spots = { tl: 'left-3 top-3', tr: 'right-3 top-3 rotate-90', br: 'bottom-3 right-3 rotate-180', bl: 'bottom-3 left-3 -rotate-90' } as const
  return (
    <>
      {(Object.keys(spots) as (keyof typeof spots)[]).filter((k) => !only || only.includes(k)).map((k) => (
        <svg key={k} aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className={`pointer-events-none absolute text-[var(--gold)] opacity-70 ${spots[k]}`}>
          <path d={CORNER} />
        </svg>
      ))}
    </>
  )
}

export function Rule({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-2 text-[var(--gold)] ${className}`}>
      <i className="h-px w-12 bg-gradient-to-r from-transparent to-current opacity-70" />
      <svg width="9" height="9" viewBox="0 0 9 9" fill="currentColor"><path d="M4.5 0 L9 4.5 L4.5 9 L0 4.5 Z" /></svg>
      <i className="h-px w-12 bg-gradient-to-l from-transparent to-current opacity-70" />
    </span>
  )
}
