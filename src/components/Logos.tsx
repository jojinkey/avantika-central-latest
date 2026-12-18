/** Small inline marks for review sources and the four brands. Source colours live in tokens.css. */
export function ChannelLogo({ name }: { name: string }) {
  const n = name.toLowerCase()
  const box = 'h-10 w-10 shrink-0 rounded-xl'
  if (n.includes('google'))
    return (
      <svg viewBox="0 0 48 48" className={`${box} border border-[var(--line)] bg-white p-2`} role="img" aria-label="Google">
        <path fill="var(--g-blue)" d="M45 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2 5-4.4 6.6v5.5h7.1c4.2-3.8 6.500-9.500 6.500-16.100z" />
        <path fill="var(--g-green)" d="M24 46c5.900 0 10.900-2 14.500-5.300l-7.100-5.500c-2 1.300-4.500 2.100-7.400 2.100-5.700 0-10.500-3.800-12.300-9H4.400v5.700C8 41.1 15.400 46 24 46z" />
        <path fill="var(--g-yellow)" d="M11.700 28.300c-.4-1.3-.7-2.800-.7-4.3s.3-3 .7-4.3V14H4.400C2.900 17 2 20.400 2 24s.9 7 2.4 10z" />
        <path fill="var(--g-red)" d="M24 10.700c3.200 0 6.100 1.100 8.400 3.300l6.300-6.300C34.900 4.1 29.900 2 24 2 15.400 2 8 6.900 4.400 14l7.300 5.700c1.800-5.2 6.600-9 12.300-9z" />
      </svg>
    )
  const mark = (bg: string, text: string) => (
    <span aria-label={name} role="img" className={`${box} flex items-center justify-center text-[10px] font-bold text-white`} style={{ background: bg }}>{text}</span>
  )
  if (n.includes('zomato')) return mark(n.includes('dining') ? 'var(--zomato-dining)' : 'var(--zomato)', 'zomato')
  if (n.includes('swiggy')) return mark('var(--swiggy)', 'swiggy')
  if (n.includes('tripadvisor'))
    return (
      <svg viewBox="0 0 40 40" className={box} role="img" aria-label="Tripadvisor">
        <rect width="40" height="40" rx="10" fill="var(--tripadvisor)" />
        {[13, 27].map((x) => (
          <g key={x}><circle cx={x} cy="22" r="7" fill="white" /><circle cx={x} cy="22" r="3" fill="black" /></g>
        ))}
        <path d="M6 14c8-6 20-6 28 0z" fill="black" />
      </svg>
    )
  return mark('var(--teak)', name.slice(0, 2).toUpperCase())
}

export function BrandMark({ brand, className = 'h-5 w-5' }: { brand: string; className?: string }) {
  if (brand === 'kampai') return <span aria-hidden className={`${className} flex items-center justify-center leading-none`}>絣</span>
  const d: Record<string, string> = {
    all: 'M12 3l2.5 6.500L21 12l-6.500 2.500L12 21l-2.5-6.500L3 12l6.500-2.500z',
    elan: 'M3 21h18M3 10h18M6 10v11M10 10v11M14 10v11M18 10v11M12 3L2 10h20z',
    vasantkunj: 'M3 21h18M5 21V9l7-6 7 6v12M10 21v-6h4v6',
    embassyC: 'M12 7V5M3 18h18M4 18a8 8 0 0116 0',
    basque: 'M12 21v-7m0 0a5 5 0 005-5c0-2.500-2-4.500-5-4.500S7 6.500 7 9a5 5 0 005 5z',
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d[brand] ?? d.all} />
    </svg>
  )
}
