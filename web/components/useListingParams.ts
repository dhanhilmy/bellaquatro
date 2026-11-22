'use client'
import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {useCallback} from 'react'

// Listing state (search, filters, sort) lives in the URL so it can be shared and survives reloads.
export function useListingParams(filterKeys: string[], defaultSort: string) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const selected = Object.fromEntries(
    filterKeys.map((k) => [k, (params.get(k) ?? '').split(',').filter(Boolean)]),
  ) as Record<string, string[]>
  const sort = params.get('sort') ?? defaultSort
  const q = (params.get('q') ?? '').trim()

  const update = useCallback(
    (patch: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString())
      for (const [k, v] of Object.entries(patch)) {
        if (v) next.set(k, v)
        else next.delete(k)
      }
      const qs = next.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname, {scroll: false})
    },
    [params, pathname, router],
  )

  return {
    selected,
    sort,
    q,
    setFilters: (f: Record<string, string[]>) =>
      update(Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.join(',') || null]))),
    setSort: (s: string) => update({sort: s === defaultSort ? null : s}),
    clearQuery: () => update({q: null}),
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
