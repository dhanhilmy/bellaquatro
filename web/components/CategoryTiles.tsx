'use client'
import Link from 'next/link'
import {useEffect, useRef, useState} from 'react'
import {ChevronIcon} from './Icons'
import type {Category} from '@/lib/types'

// Each tile spans two columns of the 12-column grid (designer's revision), so six fit in a row and
// the rest scroll sideways. Arrows appear on desktop when there is more to see; touch screens swipe.
export default function CategoryTiles({categories, active}: {categories: Category[]; active?: string}) {
  const row = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({start: true, end: true})

  useEffect(() => {
    const el = row.current
    if (!el) return
    const update = () =>
      setEdges({start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2})
    // bring the current category into view, e.g. the 7th tile on its own page
    const current = el.querySelector<HTMLElement>('[aria-current="page"]')
    if (current && current.offsetLeft + current.offsetWidth > el.clientWidth) el.scrollLeft = current.offsetLeft
    update()
    el.addEventListener('scroll', update, {passive: true})
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // one tile (two columns plus a gutter) per click
  const step = (dir: number) => {
    const el = row.current
    const tile = el?.querySelector<HTMLElement>('a')
    if (el && tile) el.scrollBy({left: dir * (tile.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')), behavior: 'smooth'})
  }

  const arrow = 'absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-gold shadow-[0_3px_8px_rgba(0,0,0,0.2)] transition-colors hover:bg-gold hover:text-white max-xl:hidden'

  return (
    <section className="bg-mist py-[59px] max-md:py-8">
      <div className="wrap relative">
        <div
          ref={row}
          className="flex snap-x gap-[var(--grid-gutter)] overflow-x-auto py-1.5 [scrollbar-width:none] max-xl:pb-3 max-xl:[scrollbar-width:auto] [&::-webkit-scrollbar]:hidden max-xl:[&::-webkit-scrollbar]:block"
        >
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}/`}
              aria-current={active === c.slug ? 'page' : undefined}
              // two of twelve columns: (row width - 11 gutters) / 6 + 1 gutter
              className={`flex h-[110px] w-[calc((100%-11*var(--grid-gutter))/6+var(--grid-gutter))] shrink-0 snap-start items-center justify-center rounded-base px-3 text-center text-2xl font-bold shadow-[0_3px_6px_rgba(0,0,0,0.16)] transition-colors max-xl:w-[200px] max-md:h-[72px] max-md:w-[150px] max-md:text-lg ${
                active === c.slug ? 'bg-gold text-white' : 'bg-white text-gold hover:bg-gold hover:text-white'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>
        {!edges.start && (
          <button type="button" onClick={() => step(-1)} aria-label="Previous categories" className={`${arrow} left-[calc(var(--grid-margin)-22px)]`}>
            <ChevronIcon dir="left" className="size-5" />
          </button>
        )}
        {!edges.end && (
          <button type="button" onClick={() => step(1)} aria-label="More categories" className={`${arrow} right-[calc(var(--grid-margin)-22px)]`}>
            <ChevronIcon className="size-5" />
          </button>
        )}
      </div>
    </section>
  )
}
