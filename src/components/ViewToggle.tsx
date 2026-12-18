export type ViewMode = 'grid' | 'list'

export function ViewToggle({ viewMode, setViewMode }: { viewMode: ViewMode; setViewMode: (v: ViewMode) => void }) {
  return (
    <div className="flex items-center gap-2 pl-1 text-xs text-[var(--ink-soft)]">
      <span className="text-[11px] uppercase tracking-wider font-medium text-[var(--ink-faint)]">
        View
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setViewMode('grid')}
          className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
            viewMode === 'grid'
              ? 'bg-[#ad8143] text-white shadow-sm'
              : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] hover:text-[var(--ink)]'
          }`}
          title="Grid View"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 4h6v6H4zm10 0h6v6h-6zm-10 10h6v6H4zm10 0h6v6h-6z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => setViewMode('list')}
          className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
            viewMode === 'list'
              ? 'bg-[#ad8143] text-white shadow-sm'
              : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] hover:text-[var(--ink)]'
          }`}
          title="List View"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
