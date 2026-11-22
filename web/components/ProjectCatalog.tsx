'use client'
import ListingBar from './ListingBar'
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
  const {selected, sort, q, setFilters, setSort, clearQuery} = useListingParams(['location', 'status'], 'newest')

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

  return (
    <div className="min-w-0 flex-1">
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
      />
      {items.length ? (
        <div className="mt-7 grid grid-cols-4 gap-[18px] max-xl:grid-cols-3 max-md:mt-4 max-md:grid-cols-2 max-md:gap-3">
          {items.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-lg text-muted">No projects match your search.</p>
      )}
    </div>
  )
}
