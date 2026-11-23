'use client'
import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {useCallback} from 'react'

// Listing state (search, filters, sort, page) lives in the URL so it can be shared and survives reloads.
export function useListingParams(filterKeys: string[], defaultSort: string) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const selected = Object.fromEntries(
    filterKeys.map((k) => [k, (params.get(k) ?? '').split(',').filter(Boolean)]),
  ) as Record<string, string[]>
  const sort = params.get('sort') ?? defaultSort
  const q = (params.get('q') ?? '').trim()
  // ?page=2; anything that is not a whole number of at least 1 means page 1
  const page = Math.max(1, Math.floor(Number(params.get('page'))) || 1)

  const update = useCallback(
    (patch: Record<string, string | null>, push = false) => {
      const next = new URLSearchParams(params.toString())
      for (const [k, v] of Object.entries(patch)) {
        if (v) next.set(k, v)
        else next.delete(k)
      }
      const qs = next.toString()
      const url = qs ? `${pathname}?${qs}` : pathname
      // a new page is a step the Back button should undo; filter and sort changes replace the entry
      if (push) router.push(url, {scroll: false})
      else router.replace(url, {scroll: false})
    },
    [params, pathname, router],
  )

  return {
    selected,
    sort,
    q,
    page,
    // changing what is listed starts again from page 1
    setFilters: (f: Record<string, string[]>) =>
      update({...Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.join(',') || null])), page: null}),
    setSort: (s: string) => update({sort: s === defaultSort ? null : s, page: null}),
    clearQuery: () => update({q: null, page: null}),
    setPage: (n: number) => update({page: n > 1 ? String(n) : null}, true),
  }
}

export const matches = (q: string, ...fields: (string | undefined)[]) => {
  if (!q) return true
  const hay = fields.filter(Boolean).join(' ').toLowerCase()
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((t) => hay.includes(t))
}
