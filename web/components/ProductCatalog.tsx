'use client'
import ListingBar from './ListingBar'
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
  const {selected, sort, q, setFilters, setSort, clearQuery} = useListingParams(['category'], 'newest')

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

  return (
    <div className="min-w-0 flex-1">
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
      />
      {items.length ? (
        <div className="mt-4 grid grid-cols-4 gap-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-md:gap-3">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-lg text-muted">No products match your search.</p>
      )}
    </div>
  )
}
