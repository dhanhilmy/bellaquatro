import {ChevronIcon} from './Icons'

export const PER_PAGE = 20 // four rows of five cards on desktop

// Page numbers to show: always the first and last, the current one with a neighbour on each side,
// and "…" for the gaps, e.g. 1 … 4 5 6 … 12.
export function pageList(page: number, pages: number): (number | '…')[] {
  if (pages <= 7) return Array.from({length: pages}, (_, i) => i + 1)
  const out: (number | '…')[] = [1]
  let from = Math.max(2, Math.min(page - 1, pages - 4))
  let to = Math.min(pages - 1, Math.max(page + 1, 5))
  // a "…" that would hide a single page shows that page instead
  if (from === 3) from = 2
  if (to === pages - 2) to = pages - 1
  if (from > 2) out.push('…')
  for (let i = from; i <= to; i++) out.push(i)
  if (to < pages - 1) out.push('…')
  out.push(pages)
  return out
}

// No frame in the design: round buttons like the search, filter and sort icons in the listing bar.
export default function Pagination({page, pages, onChange}: {page: number; pages: number; onChange: (n: number) => void}) {
  if (pages < 2) return null
  const box = 'grid size-[38px] place-items-center rounded-full border-2 text-base font-bold transition-colors max-md:size-10'
  const idle = 'border-gold text-gold hover:bg-gold hover:text-white'
  const arrow = `${box} ${idle} disabled:pointer-events-none disabled:opacity-30`
  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2 max-md:mt-8 max-md:gap-1.5">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page" className={arrow}>
        <ChevronIcon dir="left" className="size-5" />
      </button>
      {/* phones: "4 / 7" between the arrows, so the row never wraps */}
      <span className="hidden px-3 text-base font-bold text-ink max-md:inline" aria-live="polite">
        {page} / {pages}
      </span>
      {pageList(page, pages).map((n, i) =>
        n === '…' ? (
          <span key={`gap-${i}`} className="w-6 text-center text-muted max-md:hidden" aria-hidden>
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            aria-label={`Page ${n}`}
            aria-current={n === page ? 'page' : undefined}
            className={`${box} max-md:hidden ${n === page ? 'border-gold bg-gold text-white' : idle}`}
          >
            {n}
          </button>
        ),
      )}
      <button type="button" onClick={() => onChange(page + 1)} disabled={page === pages} aria-label="Next page" className={arrow}>
        <ChevronIcon className="size-5" />
      </button>
    </nav>
  )
}
