'use client'
import {useRouter} from 'next/navigation'
import {useRef} from 'react'
import ListingBar from './ListingBar'
import Pagination, {PER_PAGE} from './Pagination'
import ProjectCard from './ProjectCard'
import {matches, useListingParams} from './useListingParams'
import type {Location, Project} from '@/lib/types'

const SORTS = [
  {value: 'newest', label: 'Newest'},
  {value: 'oldest', label: 'Oldest'},
  {value: 'az', label: 'A to Z'},
  {value: 'za', label: 'Z to A'},
]

export default function ProjectCatalog({projects, locations}: {projects: Project[]; locations: Location[]}) {
  const {selected, sort, q, setFilters, setSort, clearQuery, page, setPage} = useListingParams(['location', 'status'], 'newest')
  const router = useRouter()
  // Search covers every project, as the sidebar search did.
  const search = (term: string) => router.push(term ? `/projects/?q=${encodeURIComponent(term)}` : '/projects/')

  const items = projects
    .filter((p) => !selected.location.length || selected.location.includes(p.location.slug))
    .filter((p) => !selected.status.length || selected.status.includes(p.status))
    .filter((p) => matches(q, p.name, p.location.name, ...(p.projectTypes ?? []), ...p.productsUsed.map((x) => x.name)))
    .sort((a, b) => {
      if (sort === 'az') return a.name.localeCompare(b.name)
      if (sort === 'za') return b.name.localeCompare(a.name)
      const d = (a.date ?? '').localeCompare(b.date ?? '')
      return sort === 'oldest' ? d : -d
    })

  // "Projects in Bali", "Projects in Jakarta & Bali", "Projects in Bali, Jakarta & Singapore"
  const locNames = locations.filter((l) => selected.location.includes(l.slug)).map((l) => l.name)
  const title = locNames.length
    ? `Projects in ${locNames.length > 1 ? `${locNames.slice(0, -1).join(', ')} & ${locNames.at(-1)}` : locNames[0]}`
    : 'All Projects'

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
        filters={[
          {key: 'location', title: 'Location', options: locations.map((l) => ({value: l.slug, label: l.name}))},
          {
            key: 'status',
            title: 'Status',
            options: [
              {value: 'ongoing', label: 'Ongoing'},
              {value: 'finished', label: 'Finished'},
            ],
          },
        ]}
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
          <div className="mt-7 grid grid-cols-5 gap-[var(--grid-gutter)] max-xl:grid-cols-3 max-xl:gap-[18px] max-md:mt-4 max-md:grid-cols-2 max-md:gap-3">
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <Pagination page={current} pages={pages} onChange={goTo} />
        </>
      ) : (
        <p className="mt-16 text-center text-base text-muted">No projects match your search.</p>
      )}
    </div>
  )
}
