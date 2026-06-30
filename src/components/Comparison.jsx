const rows = [
  { feature: 'Direct communication with the developer' },
  { feature: 'Production-ready code, not just a demo' },
  { feature: 'Transparent, upfront pricing' },
  { feature: 'Custom-built to your business, not a template' },
  { feature: 'Ongoing support after launch' },
  { feature: 'Real-time project updates' },
]

function CheckIcon() {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent text-white shrink-0">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
    </span>
  )
}

function CrossIcon() {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface text-muted shrink-0">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
    </span>
  )
}

function Comparison() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12 md:mb-16">
          <span className="text-accent text-sm font-semibold tracking-wide uppercase">The difference</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3">Why ApexMind, not a template builder</h2>
        </div>

        <div className="hidden sm:block rounded-2xl border border-surface overflow-hidden">
          <div className="grid grid-cols-3 bg-surface text-sm font-semibold">
            <div className="p-4 md:p-5">Features</div>
            <div className="p-4 md:p-5 text-center text-muted">Generic Builders</div>
            <div className="p-4 md:p-5 text-center bg-dark text-white rounded-tr-2xl">ApexMind</div>
          </div>

          {rows.map((row, i) => (
            <div key={row.feature} className={`grid grid-cols-3 items-center ${i !== rows.length - 1 ? 'border-b border-surface' : ''}`}>
              <div className="p-4 md:p-5 text-sm md:text-[15px] text-ink font-medium">{row.feature}</div>
              <div className="p-4 md:p-5 flex justify-center"><CrossIcon /></div>
              <div className="p-4 md:p-5 flex justify-center bg-accent/5"><CheckIcon /></div>
            </div>
          ))}
        </div>

        <div className="sm:hidden space-y-3">
          {rows.map((row) => (
            <div key={row.feature} className="rounded-xl border border-surface p-4 flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-ink">{row.feature}</p>
              <CheckIcon />
            </div>
          ))}
          <p className="text-center text-xs text-muted pt-2">Every item above — included with ApexMind.</p>
        </div>
      </div>
    </section>
  )
}

export default Comparison