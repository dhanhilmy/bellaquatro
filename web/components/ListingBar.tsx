'use client'
import {useEffect, useRef, useState} from 'react'
import {CloseIcon, SearchIcon} from './Icons'

export type Option = {value: string; label: string}
export type FilterGroup = {key: string; title: string; options: Option[]}

function FilterGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 8h10M18 8h2M4 16h2M10 16h10" />
      <circle cx="16" cy="8" r="2" />
      <circle cx="8" cy="16" r="2" />
    </svg>
  )
}
function SortGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M9 5v14M5 9l4-4 4 4M15 19V9" />
    </svg>
  )
}

function Radio({checked}: {checked: boolean}) {
  return (
    <span className="grid size-[13px] place-items-center rounded-full border-[1.5px] border-white">
      {checked && <span className="size-[7px] rounded-full bg-white" />}
    </span>
  )
}

type Props = {
  title: string
  count: number
  filters: FilterGroup[]
  selected: Record<string, string[]>
  onApplyFilters: (next: Record<string, string[]>) => void
  sortOptions: Option[]
  sort: string
  onApplySort: (s: string) => void
  query?: string
  onClearQuery?: () => void
  /** Adds a search button next to filter and sort (product listings). */
  onSearch?: (q: string) => void
}

export default function ListingBar(props: Props) {
  const [open, setOpen] = useState<'filter' | 'sort' | 'search' | null>(null)
  const [term, setTerm] = useState(props.query ?? '')
  const [draft, setDraft] = useState(props.selected)
  const [draftSort, setDraftSort] = useState(props.sort)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(null)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  const toggle = (which: 'filter' | 'sort' | 'search') => {
    setDraft(props.selected)
    setDraftSort(props.sort)
    setTerm(props.query ?? '')
    setOpen((o) => (o === which ? null : which))
  }

  const toggleValue = (key: string, value: string) =>
    setDraft((d) => {
      const cur = d[key] ?? []
      return {...d, [key]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]}
    })

  const activeFilters = Object.values(props.selected).flat().length

  const iconBtn = (which: 'filter' | 'sort' | 'search') =>
    `relative grid size-[38px] place-items-center rounded-full border-2 border-white text-white ${open === which ? 'bg-white/20' : ''}`
  const panel = 'absolute top-full right-0 z-30 w-[210px] rounded-base bg-gold p-6 text-white shadow-[0_6px_16px_rgba(0,0,0,0.25)]'
  const btn = 'mt-3 h-9 w-full rounded-base text-xs font-bold'

  return (
    <div className="flex h-[79px] items-stretch max-md:h-16" ref={ref}>
      <div
        className="bar-fade flex min-w-0 flex-1 items-center gap-4 rounded-l-base px-8 max-md:gap-2 max-md:px-4"
      >
        <h2 className="truncate text-2xl font-bold text-ink max-md:text-lg">{props.title}</h2>
        <span className="shrink-0 text-sm text-muted">({props.count})</span>
        {props.query && (
          <button
            onClick={props.onClearQuery}
            className="flex min-w-0 shrink items-center gap-1 rounded-full bg-white px-3 py-1 text-sm text-ink hover:text-gold"
          >
            <span className="truncate">“{props.query}”</span> <CloseIcon className="size-3.5 shrink-0" />
          </button>
        )}
      </div>
      <div className={`relative flex shrink-0 items-center justify-center gap-2 rounded-r-base bg-gold ${props.onSearch ? 'px-5 max-md:px-3' : 'w-[122px]'}`}>
        {props.onSearch && (
          <button onClick={() => toggle('search')} aria-expanded={open === 'search'} aria-label="Search" className={iconBtn('search')}>
            <SearchIcon className="size-[18px]" />
          </button>
        )}
        {props.filters.length > 0 && (
          <button
            onClick={() => toggle('filter')}
            aria-expanded={open === 'filter'}
            aria-label="Filter"
            className={iconBtn('filter')}
          >
            <FilterGlyph />
            {activeFilters > 0 && (
              <span className="absolute -top-1.5 -right-1.5 grid size-4 place-items-center rounded-full bg-olive text-[10px] font-bold">
                {activeFilters}
              </span>
            )}
          </button>
        )}
        <button
          onClick={() => toggle('sort')}
          aria-expanded={open === 'sort'}
          aria-label="Sort"
          className={iconBtn('sort')}
        >
          <SortGlyph />
        </button>

        {open === 'search' && props.onSearch && (
          <form
            className={`${panel} w-[300px] max-md:w-[min(300px,calc(100vw-40px))]`}
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              props.onSearch?.(term.trim())
              setOpen(null)
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <label htmlFor="listing-search" className="font-bold">
                Search
              </label>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close">
                <CloseIcon className="size-4" />
              </button>
            </div>
            <input
              id="listing-search"
              autoFocus
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="looking for something?"
              className="h-10 w-full rounded-base bg-white px-3 text-sm text-ink placeholder:text-muted/70 focus:outline-none max-md:text-base"
            />
            <button type="submit" className={`${btn} mt-4 bg-white text-gold`}>
              Search
            </button>
          </form>
        )}

        {open === 'sort' && (
          <div className={panel} role="dialog" aria-label="Sort by">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-bold">Sort By</span>
              <button onClick={() => setOpen(null)} aria-label="Close">
                <CloseIcon className="size-4" />
              </button>
            </div>
            <ul className="space-y-3.5 text-xs">
              {props.sortOptions.map((o) => (
                <li key={o.value}>
                  <button className="flex w-full items-center justify-between" onClick={() => setDraftSort(o.value)}>
                    {o.label} <Radio checked={draftSort === o.value} />
                  </button>
                </li>
              ))}
            </ul>
            <button
              className={`${btn} mt-6 bg-white text-gold`}
              onClick={() => {
                props.onApplySort(draftSort)
                setOpen(null)
              }}
            >
              Apply
            </button>
          </div>
        )}

        {open === 'filter' && (
          <div className={panel} role="dialog" aria-label="Filter by">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-bold">Filter By</span>
              <button onClick={() => setOpen(null)} aria-label="Close">
                <CloseIcon className="size-4" />
              </button>
            </div>
            {props.filters.map((g) => (
              <div key={g.key} className="mb-5">
                <p className="mb-3 text-xs font-bold">{g.title}</p>
                <ul className="space-y-3 text-xs">
                  {g.options.map((o) => (
                    <li key={o.value}>
                      <button className="flex w-full items-center justify-between" onClick={() => toggleValue(g.key, o.value)}>
                        {o.label} <Radio checked={(draft[g.key] ?? []).includes(o.value)} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <button
              className={`${btn} border-2 border-white text-white`}
              onClick={() => {
                const empty = Object.fromEntries(props.filters.map((g) => [g.key, []]))
                setDraft(empty)
                props.onApplyFilters(empty)
                setOpen(null)
              }}
            >
              Reset
            </button>
            <button
              className={`${btn} bg-white text-gold`}
              onClick={() => {
                props.onApplyFilters(draft)
                setOpen(null)
              }}
            >
              Apply
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
