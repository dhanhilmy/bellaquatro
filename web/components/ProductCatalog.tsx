'use client'
import {useRouter} from 'next/navigation'
import {useRef} from 'react'
import ListingBar from './ListingBar'
import Pagination, {PER_PAGE} from './Pagination'
import ProductCard, {productTitle} from './ProductCard'
import {matches, useListingParams} from './useListingParams'
import type {Category, ProductCard as P} from '@/lib/types'

const SORTS = [
  {value: 'newest', label: 'Newest'},
  {value: 'az', label: 'A to Z'},
  {value: 'za', label: 'Z to A'},
]

export default function ProductCatalog({
  title,
  products,
  categories,
}: {
  title: string
  products: P[]
  categories: Category[]
}) {
  const router = useRouter()
  // Search covers every product, as the sidebar search did, so it starts from /products/.
  const search = (term: string) => router.push(term ? `/products/?q=${encodeURIComponent(term)}` : '/products/')
  const {selected, sort, q, setFilters, setSort, clearQuery, page, setPage} = useListingParams(['category'], 'newest')

  const present = new Set(products.map((p) => p.category.slug))
  const catOptions = categories.filter((c) => present.has(c.slug)).map((c) => ({value: c.slug, label: c.name}))

  const items = products
    .filter((p) => !selected.category.length || selected.category.includes(p.category.slug))
    .filter((p) => matches(q, productTitle(p), p.category.name))
    .sort((a, b) => {
      if (sort === 'az') return productTitle(a).localeCompare(productTitle(b))
      if (sort === 'za') return productTitle(b).localeCompare(productTitle(a))
      return Number(!!b.isNew) - Number(!!a.isNew) || a.order - b.order
    })

  // 20 cards a page; a page number past the end (e.g. after filtering) shows the last page
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE))
  const current = Math.min(page, pages)
  const shown = items.slice((current - 1) * PER_PAGE, current * PER_PAGE)
  const top = useRef<HTMLDivElement>(null)
  const goTo = (n: number) => {
    setPage(n)
    top.current?.scrollIntoView({behavior: 'smooth', block: 'start'})
  }

  return (
    // columns 3–12 of the page grid (the sidebar takes 1–2)
    // scroll-mt keeps the bar below the sticky header when a new page scrolls up to it
    <div ref={top} className="col-span-10 min-w-0 scroll-mt-36 max-xl:col-span-5 max-lg:scroll-mt-24 max-md:scroll-mt-20 max-lg:col-span-full">
      <ListingBar
        title={title}
        count={items.length}
        filters={catOptions.length > 1 ? [{key: 'category', title: 'Category', options: catOptions}] : []}
        selected={selected}
        onApplyFilters={setFilters}
        sortOptions={SORTS}
        sort={sort}
        onApplySort={setSort}
        query={q}
        onClearQuery={clearQuery}
        onSearch={search}
      />
      {items.length ? (
        <>
          {/* five cards a row, each spanning two of the page's columns 3–12 */}
          <div className="mt-4 grid grid-cols-5 gap-[var(--grid-gutter)] max-xl:grid-cols-3 max-xl:gap-4 max-md:grid-cols-2 max-md:gap-3">
            {shown.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <Pagination page={current} pages={pages} onChange={goTo} />
        </>
      ) : (
        <p className="mt-16 text-center text-base text-muted">No products match your search.</p>
      )}
    </div>
  )
}
