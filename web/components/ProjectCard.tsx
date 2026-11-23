import Link from 'next/link'
import Picture from './Picture'
import StatusBadge from './StatusBadge'
import {CalendarIcon, PinSolidIcon} from './Icons'
import {formatDate, projectHref} from '@/lib/site'
import type {Project} from '@/lib/types'

export default function ProjectCard({project: p}: {project: Project}) {
  return (
    <Link href={projectHref(p.slug)} className="group relative block aspect-[241/301] overflow-hidden rounded-base">
      <Picture
        img={p.gallery[0]}
        w={340}
        ratio={301 / 241}
        className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
      />
      <div className="card-shade absolute inset-0" />
      <span className="absolute top-4 right-0">
        <StatusBadge status={p.status} size="sm" />
      </span>
      <div className="absolute right-5 bottom-5 left-6 text-white max-md:right-3 max-md:bottom-3 max-md:left-4">
        <h3 className="text-lg leading-tight font-bold max-md:text-[15px]">{p.name}</h3>
        <p className="mt-2 flex items-center gap-2 text-[9px]">
          <CalendarIcon className="size-2.5" /> {formatDate(p.date)}
        </p>
        <p className="mt-0.5 flex items-center gap-2 text-[9px]">
          <PinSolidIcon className="size-2.5" /> {p.location.name}
        </p>
      </div>
    </Link>
  )
}
